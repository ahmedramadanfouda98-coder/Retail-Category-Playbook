# Assortment & SKU Rationalization | التشكيلة وترشيد عدد الأصناف

> **ملخص بالعربي:** التشكيلة الصحيحة ليست الأكبر، بل التي تغطي احتياجات العميل بأقل عدد من الأصناف المكررة. "العرض" (Breadth) هو عدد الفئات الفرعية والقطاعات، و"العمق" (Depth) هو عدد الأصناف داخل كل قطاع. ترشيد الأصناف يعني حذف الأصناف الضعيفة التي يمكن للعميل استبدالها بسهولة (طلب قابل للتحويل)، والإبقاء على الأصناف الفريدة حتى لو كانت مبيعاتها متوسطة. الملف يشرح معدل البيع العادل، قابلية التحويل، نظام نقاط للترشيد، ومثال رقمي يحسب أثر الحذف على الربح، مع كود SQL وPython على بيانات Dunnhumby.

---

## 1. Concept note

### Vocabulary

| Term | Meaning | Example |
|---|---|---|
| Breadth (width) | Number of sub-categories / segments offered | Shampoo: anti-dandruff, coloured hair, kids, men, natural |
| Depth | Number of SKUs within a segment | Anti-dandruff: 14 SKUs |
| Duplication | SKUs that serve the same need with no real difference | 3 brands of 400 ml anti-dandruff at the same price |
| Rate of sale (ROS) | Sales per store per week **where the SKU is ranged** | Fair comparison across SKUs with different distribution |
| Incrementality | Share of a SKU's sales that would be **lost** if delisted | 30% |
| Transferable demand | Share that **moves** to other SKUs if delisted | 70% |
| Must-stock | SKUs kept regardless of numbers (KVI, regulatory, strategic) | Paracetamol, PL entry rice |

### Why rationalize?

Every extra SKU costs: shelf space, inventory, handling, more stock-outs on other SKUs (thinner facings), complexity in buying and planning, shopper confusion. Typical range reviews remove 10-20% of SKUs in mature categories with flat or rising category sales, because demand transfers and the remaining SKUs get better availability and space.

### Assortment health metrics

| Metric | Formula | Healthy signal (indicative) |
|---|---|---|
| % SKUs making 80% of sales | Count of A-SKUs / total SKUs | 20-35% in grocery; lower in DIY/pharmacy (long tail is normal) |
| Sales per SKU | Category sales / active SKUs | Growing year on year |
| SKUs per segment vs segment share | Share of SKUs / share of sales | Ratio 0.7-1.3 |
| Tail share | Sales of bottom 20% SKUs / category sales | < 2-3% |
| New SKU success rate | New SKUs kept after 26 weeks / new SKUs launched | > 50% |

---

## 2. Rate of sale: compare fairly

`ROS = Units (or sales) / (Number of stores ranged × weeks on sale)`

| SKU | Units 13 wks | Stores ranged | Weeks on sale | Total rank | ROS (units/store/week) | ROS rank |
|---|---|---|---|---|---|---|
| A | 26,000 | 100 | 13 | 1 | 20.0 | 2 |
| B | 9,100 | 25 | 13 | 2 | 28.0 | 1 |
| C | 7,800 | 100 | 6 | 3 | 13.0 | 3 |

SKU B looks second on total units but sells best per store; it deserves wider distribution. SKU C launched mid-period; compare on weeks on sale.

---

## 3. Worked example (synthetic): delist decision with transferable demand

KSA supermarket, shampoo. Candidate SKU X: Brand D anti-dandruff 400 ml.

| Item | Value |
|---|---|
| Monthly net sales | 12,000 SAR |
| Margin % | 22% → GP 2,640 SAR |
| Estimated transferability | 70% (most buyers also buy other anti-dandruff SKUs) |
| Average margin of SKUs receiving the demand | 26% |
| Average inventory at cost | 9,000 SAR; carrying cost 20%/year |
| Space freed | 2 facings, given to best seller Y |
| Expected extra GP from Y's extra facings | 600 SAR/month (from space test, see planogram file) |

**Impact per month**

| Line | Calculation | SAR |
|---|---|---|
| GP lost on X | −12,000 × 22% | −2,640 |
| GP recovered via transfer | +12,000 × 70% × 26% | +2,184 |
| Inventory carrying cost saved | +9,000 × 20% / 12 | +150 |
| Space reallocated to Y | | +600 |
| **Net** | | **+294 SAR/month** |

Break-even transferability (ignoring space and inventory gains): `2,640 / (12,000 × 26%) = 85%`. With space and inventory: `(2,640 − 750) / 3,120 = 61%`. If you believe ≥ 61% of demand transfers, delist.

---

## 4. Estimating incrementality

| Method | Data | How |
|---|---|---|
| Exclusive buyer share | Loyalty card | % of the SKU's buyers who bought **no other SKU** in the same segment in 52 weeks. High = less transferable |
| Out-of-stock natural experiment | POS + stock data | When X was out of stock for a week, did segment sales fall? Fall / X's normal sales = incrementality |
| Past delists | POS | Segment sales 8 weeks before vs after similar delists, vs control stores |
| Attribute uniqueness (CDT) | Product attributes | If no other SKU shares the key attributes (size, form, flavour, claim), expect low transfer |
| Shopper survey | "If not available, what would you do?" | Buy another / buy elsewhere / not buy |

**Exclusive buyer share → transferability (simple rule)**

`Transferability ≈ 1 − exclusive buyer share × (1 − within-store substitution among exclusives)`

If 40% of buyers are exclusive and half of those would still pick another SKU here, transferability ≈ `1 − 0.40 × 0.5 = 80%`.

---

## 5. SKU rationalization scoring

| Signal | Measure | Weight |
|---|---|---|
| Rate of sale | Units per store per week | 30% |
| Profit | GP per store per week | 25% |
| Incrementality | 1 − transferability (or exclusive buyer share) | 20% |
| Trend | 13 weeks vs same 13 weeks LY | 10% |
| Strategic fit | Role/CDT gap/PL/KVI (0 or 1) | 15% |

Score each signal as a percentile within the sub-category. Bottom 10-15% by score → delist review list, **minus** must-stock items, items < 12 weeks old (judge at 4/8/12 weeks instead), and seasonal items out of season.

---

## 6. Excel template

Sheet `Range_Review` (one row per SKU):

| A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| SKU | Sub-cat | Units 13w | Stores ranged | Weeks on sale | GP 13w | Exclusive buyer % | Units LY 13w | Strategic (0/1) | ROS | GP/store/wk | Trend | Score |

- ROS: `=C2/(D2*E2)`
- GP per store per week: `=F2/(D2*E2)`
- Trend: `=IF(H2=0,"new",C2/H2-1)`
- Score (percentile within sub-category, Excel 365):
  ```
  =0.30*PERCENTRANK.INC(FILTER($J$2:$J$999,$B$2:$B$999=B2),J2)
  +0.25*PERCENTRANK.INC(FILTER($K$2:$K$999,$B$2:$B$999=B2),K2)
  +0.20*PERCENTRANK.INC(FILTER($G$2:$G$999,$B$2:$B$999=B2),G2)
  +0.10*IF(L2="new",0.5,PERCENTRANK.INC(FILTER($L$2:$L$999,($B$2:$B$999=B2)*ISNUMBER($L$2:$L$999)),L2))
  +0.15*I2
  ```
- Decision: `=IF(I2=1,"KEEP (strategic)",IF(E2<12,"TOO NEW",IF(PERCENTRANK.INC(FILTER($M$2:$M$999,$B$2:$B$999=B2),M2)<=0.15,"DELIST REVIEW","KEEP")))`
- Delist impact (per row, monthly): `=-(GP_month)+(Sales_month*Transfer%*RecvMargin%)+(InvCost*0.2/12)`

---

## 7. Python + SQL

```python
import pandas as pd

def rationalize(df, delist_pct=0.15, min_weeks=12):
    """df: sku, sub_cat, units, stores, weeks, gp, exclusive_pct, units_ly, strategic (0/1)."""
    d = df.copy()
    d["ros"] = d.units / (d.stores * d.weeks)
    d["gp_ros"] = d.gp / (d.stores * d.weeks)
    d["trend"] = d.units / d.units_ly.where(d.units_ly > 0) - 1
    g = d.groupby("sub_cat")
    pr = lambda c: g[c].rank(pct=True)
    d["score"] = (0.30 * pr("ros") + 0.25 * pr("gp_ros") + 0.20 * pr("exclusive_pct")
                  + 0.10 * pr("trend").fillna(0.5) + 0.15 * d.strategic)
    d["score_pct"] = g["score"].rank(pct=True)
    d["decision"] = "KEEP"
    d.loc[d.score_pct <= delist_pct, "decision"] = "DELIST REVIEW"
    d.loc[d.weeks < min_weeks, "decision"] = "TOO NEW"
    d.loc[d.strategic == 1, "decision"] = "KEEP (strategic)"
    return d.sort_values(["sub_cat", "score"])

def delist_impact(sales_m, margin, transfer, recv_margin, inv_cost=0, carry=0.20, space_gain=0):
    lost = -sales_m * margin
    recovered = sales_m * transfer * recv_margin
    inv = inv_cost * carry / 12
    return round(lost + recovered + inv + space_gain)

print(delist_impact(12000, 0.22, 0.70, 0.26, inv_cost=9000, space_gain=600))   # 294
```

```sql
-- Dunnhumby: exclusive buyer share per product within its sub-commodity (52 weeks)
WITH buys AS (
  SELECT DISTINCT t.household_key, t.PRODUCT_ID, p.SUB_COMMODITY_DESC
  FROM transaction_data t JOIN product p ON p.PRODUCT_ID = t.PRODUCT_ID
  WHERE t.WEEK_NO BETWEEN 50 AND 101 AND t.QUANTITY > 0
), repertoire AS (
  SELECT household_key, SUB_COMMODITY_DESC, COUNT(DISTINCT PRODUCT_ID) AS n_products
  FROM buys GROUP BY household_key, SUB_COMMODITY_DESC
)
SELECT b.PRODUCT_ID, b.SUB_COMMODITY_DESC,
       COUNT(*)                                                  AS buyers,
       AVG(CASE WHEN r.n_products = 1 THEN 1.0 ELSE 0 END)       AS exclusive_buyer_share
FROM buys b
JOIN repertoire r ON r.household_key = b.household_key AND r.SUB_COMMODITY_DESC = b.SUB_COMMODITY_DESC
GROUP BY b.PRODUCT_ID, b.SUB_COMMODITY_DESC
HAVING COUNT(*) >= 30
ORDER BY exclusive_buyer_share DESC;
```

Full open-data walkthrough: [`../04-case-studies/dunnhumby-assortment-rationalization.md`](../04-case-studies/dunnhumby-assortment-rationalization.md).

---

## 8. Retail-type adaptations

| Type | Unit of assortment | Special rule |
|---|---|---|
| Grocery | SKU | Keep PL entry + leader + 1-2 challengers per segment; halal and Arabic labelling compliance |
| Pharmacy | SKU | Essential medicines and pharmacist-recommended items are must-stock; tail is normal in Rx |
| Electronics | Model | Lifecycle-driven: plan exit 4-6 weeks before successor launch; keep one entry model per price band |
| Fashion | Option (style-colour) and size curve | Rationalize options per store cluster; buy size curves by store (GCC stores differ in size demand) |
| DIY | SKU with long tail | Keep tail via online/special order; rationalize shelf, not range offered |

## 9. Common mistakes

- Ranking by total sales instead of ROS: you delist well-performing items that are in few stores.
- Delisting the only SKU in a CDT segment (e.g. the only sulfate-free shampoo): high exclusivity, sales leave the store.
- Cutting the tail without moving space to winners: you lose sales and gain nothing.
- Ignoring supplier terms: some listings carry fees or contract commitments.
- Removing items that complete baskets for key shoppers (e.g. specific nationality products in expat-heavy areas).

## 10. Claude-ready prompt

```
Role: range review analyst.
Input: SKU table for one category [sku, sub_category, brand, brand_type,
units_13w, units_ly_13w, gp_13w, stores_ranged, weeks_on_sale,
exclusive_buyer_pct (optional), must_stock_flag, inventory_cost].
Tasks:
1. ROS and GP per store per week; trend vs LY.
2. Score within sub-category: 30% ROS, 25% GP ROS, 20% exclusivity,
   10% trend, 15% strategic. Bottom 15% = delist review (exclude
   must-stock, < 12 weeks, out-of-season seasonal).
3. For each delist candidate estimate monthly profit impact with
   transferability = 1 - exclusive_pct * 0.5 (state assumption),
   receiving margin = sub-category average.
4. Show category totals before/after: SKU count, sales, GP, % SKUs = 80%
   of sales.
Output: delist table with impact, keep-but-fix list, summary, risks.
```

## 11. Practice questions

1. SKU sells 8 units/store/week in 20 stores; another 5 units/store/week in 150 stores. Which is the better performer per store? → The first; consider wider distribution for it.
2. Sales 20,000 SAR/month, margin 30%; receiving margin 25%. Break-even transferability (no other gains)? → 6,000 / 5,000 = 120%: impossible; delisting loses margin unless space or inventory gains cover it.
3. Exclusive buyer share 60% and you believe a third of those would still buy another SKU here. Transferability? → 1 − 0.6 × (2/3) = 60%.
