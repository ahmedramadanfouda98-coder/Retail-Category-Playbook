# Case Study: ABC + Tail Cut on Dunnhumby "The Complete Journey" | دراسة حالة: تحليل ABC وتقليص الذيل

> **ملخص بالعربي:** دراسة تطبيقية خطوة بخطوة على بيانات Dunnhumby المفتوحة (معاملات حوالي 2,500 أسرة أمريكية لمدة عامين). نختار فئة، نحسب تحليل ABC بالمبيعات والهامش التقديري، معدل البيع، نسبة المشترين الحصريين لكل منتج، ثم نبني قائمة مرشحين للحذف ونقدّر الأثر. الهامش في البيانات غير متوفر، لذلك نستخدم هامشًا تجريبيًا موضحًا. الهدف تعلم المنهج وليس استنتاج أرقام لسوق معين.

---

## 1. Question

> In the `BAG SNACKS` commodity, which products can be removed with the least loss of sales, and how much of the range makes 80% of sales?

Swap in any commodity with 100+ products (e.g. `SOFT DRINKS`, `CHEESE`, `COLD CEREAL`).

## 2. Data

Download from https://www.dunnhumby.com/source-files/ (free registration). Files used:

| File | Key columns |
|---|---|
| `transaction_data.csv` | household_key, BASKET_ID, DAY, PRODUCT_ID, QUANTITY, SALES_VALUE, STORE_ID, RETAIL_DISC, WEEK_NO, COUPON_MATCH_DISC |
| `product.csv` | PRODUCT_ID, MANUFACTURER, DEPARTMENT, BRAND (National/Private), COMMODITY_DESC, SUB_COMMODITY_DESC, CURR_SIZE_OF_PRODUCT |

**Assumption (synthetic):** no cost data exists, so margin % = 25% for National brands and 35% for Private label. State this in any write-up.

## 3. Steps

1. Filter the commodity; keep the last 52 weeks (`WEEK_NO` 50-101) and `QUANTITY > 0`.
2. Per product: sales, units, estimated GP, number of stores selling it, weeks with sales, ROS.
3. ABC by sales and by GP separately; combine into a 3×3 matrix (AA, AB, ... CC).
4. Exclusive buyer share per product within its sub-commodity.
5. Rationalization score (ROS 30%, GP-ROS 25%, exclusivity 20%, trend 10%, strategic 15%: Private label = strategic).
6. Delist candidates: score bottom 15% **and** ABC class CC, excluding products first sold in the last 12 weeks.
7. Impact: transferability = 1 − exclusive share × 0.5; receiving margin = sub-commodity average.

## 4. Python (pandas)

```python
import pandas as pd

tx = pd.read_csv("transaction_data.csv")
pr = pd.read_csv("product.csv")
COMMODITY = "BAG SNACKS"

d = (tx[(tx.WEEK_NO.between(50, 101)) & (tx.QUANTITY > 0)]
       .merge(pr[["PRODUCT_ID", "BRAND", "SUB_COMMODITY_DESC", "COMMODITY_DESC"]], on="PRODUCT_ID"))
d = d[d.COMMODITY_DESC == COMMODITY].copy()
d["margin_pct"] = d.BRAND.map({"National": 0.25, "Private": 0.35})     # synthetic assumption
d["gp"] = d.SALES_VALUE * d.margin_pct

# 2. Product metrics
first_week = d.groupby("PRODUCT_ID").WEEK_NO.min()
p = d.groupby(["PRODUCT_ID", "SUB_COMMODITY_DESC", "BRAND"]).agg(
        sales=("SALES_VALUE", "sum"), units=("QUANTITY", "sum"), gp=("gp", "sum"),
        stores=("STORE_ID", "nunique"), weeks=("WEEK_NO", "nunique")).reset_index()
p["ros"] = p.units / (p.stores * p.weeks)
p["gp_ros"] = p.gp / (p.stores * p.weeks)
p["first_week"] = p.PRODUCT_ID.map(first_week)

# Trend: last 13 weeks vs previous 13 weeks
last = d[d.WEEK_NO > 88].groupby("PRODUCT_ID").QUANTITY.sum()
prev = d[d.WEEK_NO.between(76, 88)].groupby("PRODUCT_ID").QUANTITY.sum()
p["trend"] = p.PRODUCT_ID.map(last / prev - 1)

# 3. ABC by sales and by GP
def abc(series):
    s = series.sort_values(ascending=False)
    cum = s.cumsum() / s.sum()
    return cum.apply(lambda x: "A" if x <= 0.80 else "B" if x <= 0.95 else "C").reindex(series.index)
p["abc_sales"] = abc(p.set_index("PRODUCT_ID").sales).values
p["abc_gp"] = abc(p.set_index("PRODUCT_ID").gp).values
p["abc"] = p.abc_sales + p.abc_gp

# 4. Exclusive buyer share within sub-commodity
hh = d[["household_key", "PRODUCT_ID", "SUB_COMMODITY_DESC"]].drop_duplicates()
rep = hh.groupby(["household_key", "SUB_COMMODITY_DESC"]).PRODUCT_ID.nunique().rename("n").reset_index()
hh = hh.merge(rep, on=["household_key", "SUB_COMMODITY_DESC"])
excl = hh.assign(excl=(hh.n == 1)).groupby("PRODUCT_ID").excl.mean()
p["exclusive_pct"] = p.PRODUCT_ID.map(excl)

# 5. Score within sub-commodity
g = p.groupby("SUB_COMMODITY_DESC")
r = lambda c: g[c].rank(pct=True)
p["strategic"] = (p.BRAND == "Private").astype(int)
p["score"] = (0.30 * r("ros") + 0.25 * r("gp_ros") + 0.20 * r("exclusive_pct")
              + 0.10 * r("trend").fillna(0.5) + 0.15 * p.strategic)
p["score_pct"] = g.score.rank(pct=True)

# 6. Candidates
cand = p[(p.score_pct <= 0.15) & (p.abc == "CC") & (p.first_week <= 89) & (p.strategic == 0)].copy()

# 7. Impact
recv = p.groupby("SUB_COMMODITY_DESC").apply(lambda x: x.gp.sum() / x.sales.sum(), include_groups=False)
cand["transfer"] = 1 - cand.exclusive_pct.fillna(0) * 0.5
cand["recv_margin"] = cand.SUB_COMMODITY_DESC.map(recv)
cand["gp_lost"] = cand.gp
cand["gp_recovered"] = cand.sales * cand.transfer * cand.recv_margin
cand["net_gp"] = cand.gp_recovered - cand.gp_lost

summary = {
    "products": len(p),
    "pct_products_80pct_sales": round(float((p.abc_sales == "A").mean()) * 100, 1),
    "delist_candidates": len(cand),
    "candidate_sales_share_pct": round(float(cand.sales.sum() / p.sales.sum()) * 100, 2),
    "net_gp_effect": round(float(cand.net_gp.sum()), 0),
}
print(summary)
print(cand.sort_values("net_gp", ascending=False)
          [["PRODUCT_ID", "SUB_COMMODITY_DESC", "sales", "ros", "exclusive_pct", "transfer", "net_gp"]]
          .head(20).round(3))
print(pd.crosstab(p.abc_sales, p.abc_gp, values=p.sales, aggfunc="sum", normalize=True).round(3))
```

## 5. SQL equivalent (core metrics)

```sql
WITH d AS (
  SELECT t.*, p.BRAND, p.SUB_COMMODITY_DESC,
         t.SALES_VALUE * CASE WHEN p.BRAND = 'Private' THEN 0.35 ELSE 0.25 END AS gp
  FROM transaction_data t JOIN product p ON p.PRODUCT_ID = t.PRODUCT_ID
  WHERE p.COMMODITY_DESC = 'BAG SNACKS' AND t.WEEK_NO BETWEEN 50 AND 101 AND t.QUANTITY > 0
), prod AS (
  SELECT PRODUCT_ID, SUB_COMMODITY_DESC, BRAND,
         SUM(SALES_VALUE) AS sales, SUM(QUANTITY) AS units, SUM(gp) AS gp,
         COUNT(DISTINCT STORE_ID) AS stores, COUNT(DISTINCT WEEK_NO) AS weeks
  FROM d GROUP BY PRODUCT_ID, SUB_COMMODITY_DESC, BRAND
)
SELECT *,
       units * 1.0 / (stores * weeks)                                       AS ros,
       SUM(sales) OVER (ORDER BY sales DESC ROWS UNBOUNDED PRECEDING)
         / SUM(sales) OVER ()                                               AS cum_sales_share,
       CASE WHEN SUM(sales) OVER (ORDER BY sales DESC ROWS UNBOUNDED PRECEDING)
                 / SUM(sales) OVER () <= 0.80 THEN 'A'
            WHEN SUM(sales) OVER (ORDER BY sales DESC ROWS UNBOUNDED PRECEDING)
                 / SUM(sales) OVER () <= 0.95 THEN 'B' ELSE 'C' END        AS abc_sales
FROM prod
ORDER BY sales DESC;
```

## 6. Excel / Power Query route

1. Power Query: load `transaction_data.csv` and `product.csv` → Merge on PRODUCT_ID → filter commodity and weeks → Group By PRODUCT_ID (Sum SALES_VALUE, Sum QUANTITY, Count Distinct STORE_ID, Count Distinct WEEK_NO).
2. Load to a sheet; add columns: GP (`=IF([@BRAND]="Private",0.35,0.25)*[@sales]`), ROS (`=[@units]/([@stores]*[@weeks])`).
3. Sort by sales; cumulative share `=SUM($C$2:C2)/SUM($C:$C)`; ABC with `=IF(x<=0.8,"A",IF(x<=0.95,"B","C"))`.
4. Exclusive buyer share is easier in SQL/Python; import it as a column.
5. Apply the rationalization score and decision formulas from [`../01-concepts/assortment-and-sku-rationalization.md`](../01-concepts/assortment-and-sku-rationalization.md).

## 7. What to look for

- **% of products making 80% of sales**: snacks usually show a steep Pareto (often 15-25% of products).
- **AA vs CC**: CC products with low exclusivity are the safest cuts. **CA/CB** (low sales, decent GP) need a second look: often Private label or premium.
- **High exclusivity tail**: products in the C class with exclusive buyer share > 40% (specific flavours, dietary claims). Keep with minimum facings.
- **Net GP effect**: usually slightly negative before space reallocation. Add the expected gain from giving freed facings to A items (space elasticity, see the planogram file) to see the full picture.

## 8. Charts

1. Pareto curve: products ranked (x) vs cumulative sales share (y) with 80% and 95% lines.
2. 3×3 ABC matrix heatmap (sales share per cell).
3. Scatter: ROS (x, log) vs exclusive buyer share (y), delist candidates highlighted.
4. Waterfall: GP lost → GP recovered by transfer → space gain → net.

## 9. Write-up template (one page)

| Section | Content |
|---|---|
| Question | One sentence |
| Data & assumptions | Weeks, commodity, synthetic margins, transferability rule |
| Key facts | Products, % products = 80% of sales, ABC matrix |
| Recommendation | N products to delist (x% of sales), expected net GP, space to reallocate |
| Risks | Exclusive buyers, supplier terms, data limits (one retailer, US data) |
| Next step | Test in a store cluster for 8 weeks vs control |

## 10. Claude-ready prompt for this case

```
I uploaded product-level metrics from the Dunnhumby Complete Journey
(BAG SNACKS, weeks 50-101) with columns [PRODUCT_ID, SUB_COMMODITY_DESC,
BRAND, sales, units, gp (synthetic margins 25% NB / 35% PL), stores,
weeks, trend, exclusive_pct]. Run ABC by sales and GP, the
rationalization score (30/25/20/10/15, PL strategic), list delist
candidates (bottom 15% score AND CC AND not PL), estimate net GP with
transfer = 1 - exclusive_pct*0.5 and receiving margin = sub-commodity
average. Output: summary metrics, ABC matrix, candidate table, a
one-page recommendation and its risks. Remind the reader the margins
are synthetic.
```
