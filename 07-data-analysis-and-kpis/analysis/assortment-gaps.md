# Assortment Gap Analysis | تحليل فجوات التشكيلة

> **ملخص بالعربي:** فجوة التشكيلة تعني أن العميل يبحث عن شيء لا نوفره (أو نوفره بعمق أقل من حجم الطلب)، فيشتريه من منافس. نكشفها بمقارنة حصة كل قطاع من الأصناف بحصته من المبيعات أو من طلب السوق، وبفحص الخصائص (عضوي، خالٍ من السكر، أحجام عائلية) ونقاط السعر الفارغة في السلم. الملف يشرح أربع طرق مع أمثلة وكود على بيانات Instacart وUCI.

---

## 1. Four ways to find gaps

| Method | Data | Signal of a gap |
|---|---|---|
| A. SKU share vs sales/demand share | Our range + our sales, or market data | Segment with 20% of demand but 10% of SKUs (under-ranged) |
| B. Attribute coverage | Product attributes (organic, sugar-free, size, origin, halal-certified, nationality-specific) | Attribute growing in market/online search, thin in our range |
| C. Price-point coverage | Price ladder per segment | Empty price band where shoppers buy elsewhere (see ladder file) |
| D. Shopper leakage | Loyalty data, surveys, online search with "no results" | Category buyers who buy the segment elsewhere; failed searches in app |

## 2. Worked example (synthetic): yogurt, KSA supermarket vs market demand

| Segment | Market sales share | Our sales share | Our SKU share | SKU share ÷ market share | Reading |
|---|---|---|---|---|---|
| Plain full-fat | 38% | 44% | 30% | 0.79 | Efficient range, strong sales |
| Low-fat / light | 18% | 17% | 22% | 1.22 | Over-ranged: rationalize |
| Greek / high-protein | 16% | 8% | 7% | 0.44 | **Gap**: under-ranged, under-trading |
| Flavoured / kids | 20% | 23% | 33% | 1.65 | Over-ranged |
| Plant-based | 8% | 8% | 8% | 1.00 | In line |

**Fair share gap (SAR):** Greek yogurt market share 16% vs ours 8% → if our yogurt sales are 2.0 M SAR/year, closing half the gap = (16% − 8%) / 2 × 2.0 M = **80,000 SAR/year** potential, assuming the range and space are added (take space from flavoured/kids, which is over-ranged).

Formulas:
- `Range index = SKU share / demand share` (< 0.7 under-ranged, > 1.3 over-ranged; indicative)
- `Gap SAR = (market share − our share) × our category sales × capture rate`

## 3. Open-data lab 1: Instacart demand vs a hypothetical range

Instacart has no "our range", but it has demand. Use it to learn method A:

1. Demand share per aisle within a department: orders containing the aisle / orders containing the department.
2. **Assume** a hypothetical store range: count of products per aisle in `products.csv` = "our SKU share" (Instacart's own catalogue).
3. Range index = product share / demand share. Aisles with index < 0.7 are under-ranged relative to demand (e.g. fresh fruits typically have few products but huge demand: expected; read with judgment).

```python
import pandas as pd
op = pd.read_csv("order_products__prior.csv", usecols=["order_id", "product_id"])
pr = pd.read_csv("products.csv"); ai = pd.read_csv("aisles.csv"); de = pd.read_csv("departments.csv")
pr = pr.merge(ai, on="aisle_id").merge(de, on="department_id")
x = op.merge(pr[["product_id", "aisle", "department"]], on="product_id")
dept = "dairy eggs"
xd = x[x.department == dept]
demand = xd.groupby("aisle").order_id.nunique() / xd.order_id.nunique()
skus = pr[pr.department == dept].groupby("aisle").product_id.nunique()
t = pd.DataFrame({"demand_share": demand / demand.sum(), "sku_share": skus / skus.sum()})
t["range_index"] = t.sku_share / t.demand_share
print(t.sort_values("range_index").round(2))
```

Attribute gap on Instacart: flag products whose name contains "Organic", "Gluten Free", "Sugar Free", "Greek", "Almond", "Oat" and compare their **reorder rate** and demand share vs SKU share. High reorder + low SKU share = depth opportunity.

```python
import re
flags = {"organic": r"\borganic\b", "greek": r"\bgreek\b", "plant": r"\b(?:almond|oat|soy|coconut)\b",
         "sugar_free": r"(?:sugar free|no sugar|zero sugar)"}
for k, pat in flags.items():
    pr[k] = pr.product_name.str.lower().str.contains(pat, regex=True)
```

## 4. Open-data lab 2: price-point coverage on UCI Online Retail II

1. Per product family (first word(s) of `Description`, e.g. "LUNCH BAG", "CANDLE"), compute median unit `Price` per `StockCode`.
2. Bucket prices into bands (e.g. 0-1, 1-2, 2-4, 4-8, 8+ GBP).
3. Count SKUs and revenue per band. A band with high revenue per SKU and few SKUs = depth opportunity; an empty band between two busy ones = ladder hole.

```python
import pandas as pd
u = pd.read_csv("online_retail_II.csv", encoding="ISO-8859-1")
u = u[~u.Invoice.astype(str).str.startswith("C") & (u.Quantity > 0) & (u.Price > 0)]
u["family"] = u.Description.str.upper().str.extract(r"(LUNCH BAG|CANDLE|MUG|CUSHION COVER|NOTEBOOK)")[0]
u = u.dropna(subset=["family"])
sku = u.groupby(["family", "StockCode"]).agg(price=("Price", "median"),
                                              revenue=("Price", lambda s: (s * u.loc[s.index, "Quantity"]).sum()))
sku["band"] = pd.cut(sku.price, [0, 1, 2, 4, 8, 1000], labels=["0-1", "1-2", "2-4", "4-8", "8+"])
grid = sku.groupby(["family", "band"], observed=False).agg(skus=("price", "size"), revenue=("revenue", "sum"))
grid["rev_per_sku"] = grid.revenue / grid.skus
print(grid.round(0))
```

## 5. Excel template

Sheet `Gaps`:

| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| Segment | Market share | Our sales | Our SKUs | Our share | SKU share | Range index |

- Our share: `=C2/SUM($C$2:$C$10)`
- SKU share: `=D2/SUM($D$2:$D$10)`
- Range index: `=F2/B2`
- Flag: `=IF(G2<0.7,"UNDER-RANGED",IF(G2>1.3,"OVER-RANGED","OK"))`
- Gap SAR: `=MAX(0,B2-E2)*SUM($C$2:$C$10)*CaptureRate`

## 6. Examples by retail type (Saudi/GCC)

| Type | Typical gap to check |
|---|---|
| Grocery | Nationality-specific ranges (South Asian, Filipino, Egyptian, Levantine products) in expat-heavy areas; family sizes; healthy/high-protein |
| Pharmacy | Derma-cosmetics, sports nutrition, halal-certified supplements |
| Electronics | Gaming accessories, smart home, Arabic-keyboard variants |
| Fashion | Modest wear depth by size; plus sizes; kids' Eid outfits |
| DIY | Outdoor/majlis furniture before winter camping season; cooling products before summer |

## 7. Common mistakes

- Adding SKUs for every gap without removing over-ranged duplicates: space doesn't grow.
- Trusting supplier market data alone; triangulate with your loyalty leakage and app search logs.
- Ignoring store differences: a gap in one cluster may be irrelevant in another (cluster first).

## 8. Claude-ready prompt

Skill: [`../skills/assortment-gaps/SKILL.md`](../skills/assortment-gaps/SKILL.md).
