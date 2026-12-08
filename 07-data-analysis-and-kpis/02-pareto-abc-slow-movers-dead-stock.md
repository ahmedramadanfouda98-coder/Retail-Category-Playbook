# Pareto, ABC by Sales & Margin, Slow Movers & Dead Stock | باريتو وتحليل ABC والأصناف الراكدة

> **ملخص بالعربي:** تحليل باريتو يوضح أن نسبة صغيرة من الأصناف تصنع معظم المبيعات. نصنّف الأصناف A وB وC مرتين: مرة بالمبيعات ومرة بالربح، فتظهر مصفوفة 3×3 (مثل AA أو CC) لكل منها قرار مختلف. ثم نحدد الأصناف بطيئة الحركة (معدل بيع منخفض أو أيام تغطية عالية) والمخزون الميت (لا مبيعات منذ 13 أسبوعًا أو أكثر مع وجود مخزون)، ولكل حالة إجراء: تقليل الواجهات، إيقاف الطلب، النقل بين الفروع، الإرجاع للمورد، أو التخفيض التدريجي.

---

## 1. Concept note

- **Pareto principle:** a minority of SKUs make the majority of sales. In grocery, often 15-30% of SKUs make 80% of sales; in DIY and pharmacy the tail is longer.
- **ABC classification:** sort SKUs by a measure, compute cumulative share: A = up to 80%, B = 80-95%, C = last 5%. The SKU that crosses 80% stays in A.
- **Run ABC twice: by sales and by GP.** Sales-only ABC hides margin traps; GP-only ABC hides traffic builders.

### The 3×3 matrix and what to do

| Sales \ GP | A (GP) | B (GP) | C (GP) |
|---|---|---|---|
| **A (sales)** | **AA** Core: protect availability (98-99%), never out of stock | **AB** Big but thinner margin: check price ladder/cost | **AC** Traffic driver with poor margin: KVI? If not, fix price, cost or promo depth |
| **B** | **BA** Profit earner: more space/visibility | **BB** Solid middle: maintain | **BC** Review cost and price |
| **C** | **CA** Profit niche: protect, minimum facings | **CB** Niche: keep if unique (CDT) | **CC** Tail: delist review (decision tree) |

---

## 2. Worked example (synthetic): 10 SKUs, juice sub-category, 52 weeks (SAR thousands)

**Rule used:** an SKU takes the class of the band in which it **starts** (cumulative share before it). So the item that crosses 80% stays A, and the one that crosses 95% stays B.

**Step 1: ABC by sales** (sorted by sales; total 1,000)

| SKU | Sales | Cum % before | Cum % after | ABC sales |
|---|---|---|---|---|
| J1 | 400 | 0.0% | 40.0% | A |
| J2 | 200 | 40.0% | 60.0% | A |
| J3 | 150 | 60.0% | 75.0% | A |
| J4 | 80 | 75.0% | 83.0% | A (crosses 80%) |
| J5 | 60 | 83.0% | 89.0% | B |
| J6 | 45 | 89.0% | 93.5% | B |
| J7 | 30 | 93.5% | 96.5% | B (crosses 95%) |
| J8 | 20 | 96.5% | 98.5% | C |
| J9 | 10 | 98.5% | 99.5% | C |
| J10 | 5 | 99.5% | 100% | C |

**Step 2: ABC by GP** (sorted again, by GP; total 225.5)

| SKU | GP | Cum % before | Cum % after | ABC GP |
|---|---|---|---|---|
| J1 | 80.0 | 0.0% | 35.5% | A |
| J4 | 36.0 | 35.5% | 51.4% | A |
| J2 | 30.0 | 51.4% | 64.7% | A |
| J5 | 24.0 | 64.7% | 75.4% | A |
| J6 | 21.0 | 75.4% | 84.7% | A (crosses 80%) |
| J3 | 15.0 | 84.7% | 91.4% | B |
| J8 | 12.0 | 91.4% | 96.7% | B (crosses 95%) |
| J7 | 6.0 | 96.7% | 99.3% | C |
| J9 | 1.0 | 99.3% | 99.8% | C |
| J10 | 0.5 | 99.8% | 100% | C |

**Step 3: combine**

| SKU | Sales | GP | Margin % | Class | Action |
|---|---|---|---|---|---|
| J1 | 400 | 80.0 | 20% | AA | Protect availability |
| J2 | 200 | 30.0 | 15% | AA | Protect availability |
| J3 | 150 | 15.0 | 10% | **AB** | Margin trap: KVI? If not, price or cost fix |
| J4 | 80 | 36.0 | 45% | AA | Protect; candidate for more space |
| J5 | 60 | 24.0 | 40% | **BA** | Profit earner: better shelf position |
| J6 | 45 | 21.0 | 47% | **BA** | Profit earner |
| J7 | 30 | 6.0 | 20% | **BC** | Review cost/price |
| J8 | 20 | 12.0 | 60% | **CB** | Profit niche: keep, minimum facings |
| J9 | 10 | 1.0 | 10% | CC | Delist review |
| J10 | 5 | 0.5 | 10% | CC | Delist review |

J9 and J10 together are 1.5% of sales and 0.7% of GP: the delist review list.

> Lesson: compute each ABC on its **own** sorted list. Using the sales order to accumulate GP is the most common Excel error in ABC work.

---

## 3. Slow movers and dead stock

| Status | Rule (adjust per format) | Action |
|---|---|---|
| Slow mover | ROS in bottom 10% of sub-category **or** days of cover > 90 (ambient grocery) / > 180 (DIY) | Cut facings, stop automatic re-order, transfer to best stores, include in range review |
| Dead stock | No sale for ≥ 13 weeks **and** stock > 0 (grocery/pharmacy); ≥ 26 weeks (DIY/electronics accessories) | Return to vendor if terms allow → markdown ladder (−30%, then −50% after 3 weeks) → bundle → write off/donate |
| Expiry risk (food, pharma) | Remaining shelf life < 30% and days of cover > remaining days | Markdown now, move to high-traffic stores, FEFO |
| Aged stock | Received > 90 days ago (by lot) | Same as slow movers; review buying depth |

### Worked example (synthetic): pharmacy chain, 3 SKUs

| SKU | On hand | Daily units (4w) | Days of cover | Weeks since last sale | Stock value | Status | Action |
|---|---|---|---|---|---|---|---|
| Vitamin gummies 60s | 840 | 6.0 | 140 | 0 | 25,200 | Slow mover | Stop orders; transfer 300 units to 5 top stores; 2-for-1 bundle |
| Sunscreen SPF30 (old pack) | 120 | 0 | ∞ | 19 | 4,800 | Dead stock | Supplier swap to new pack (RTV), else −40% |
| Cough syrup kids | 460 | 9.5 | 48 | 0 | 9,200 | OK (seasonal, winter) | Keep; review in March |

---

## 4. Excel template

Sheet `ABC` (one row per SKU, data for 52 weeks):

| | A | B | C | D | E | F | G | H | I | J |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | SKU | Category | Sales | GP | Rank sales | Cum % sales | ABC sales | Cum % GP | ABC GP | Class |

Formulas that work **without sorting** (each row computes its own position):

- Cum % sales (F2): `=(SUMIFS($C:$C,$B:$B,B2,$C:$C,">"&C2)+C2)/SUMIFS($C:$C,$B:$B,B2)`
- ABC sales (G2): `=IF(F2-C2/SUMIFS($C:$C,$B:$B,B2)<0.8,"A",IF(F2-C2/SUMIFS($C:$C,$B:$B,B2)<0.95,"B","C"))`
- Cum % GP (H2): `=(SUMIFS($D:$D,$B:$B,B2,$D:$D,">"&D2)+D2)/SUMIFS($D:$D,$B:$B,B2)`
- ABC GP (I2): `=IF(H2-D2/SUMIFS($D:$D,$B:$B,B2)<0.8,"A",IF(H2-D2/SUMIFS($D:$D,$B:$B,B2)<0.95,"B","C"))`
- Class (J2): `=G2&I2`
- Count per cell of matrix: `=COUNTIFS($G:$G,"A",$I:$I,"C")`
- % of SKUs in class A by sales: `=COUNTIF(G2:G999,"A")/COUNTA(A2:A999)`

(Ties: two SKUs with identical sales get the same cumulative %. Add `+ROW()/1E9` to the value to break ties if needed.)

Sheet `Slow_Dead`:

- Days of cover: `=IFERROR(OnHand/(Units_4w/28),"no sales")`
- Weeks since last sale: `=CurrentWeekIdx-MAXIFS(Data[WeekIdx],Data[SKU],A2,Data[Units],">0")`
- Status: `=IF(AND(D2>=13,B2>0),"DEAD STOCK",IF(OR(C2="no sales",C2>90),"SLOW MOVER","OK"))`

The full version with live formulas is in [`templates/category-scorecard.xlsx`](templates/category-scorecard.xlsx) (sheet `SKU_ABC`).

## 5. Python and SQL

Runnable script on the synthetic dataset: [`code/python/abc_slow_movers.py`](code/python/abc_slow_movers.py) (ABC by sales and GP per category, matrix, slow/dead flags, stock value at risk). SQL versions: queries Q2 and Q3 in [`code/sql/kpi_queries.sql`](code/sql/kpi_queries.sql).

Core function:

```python
import numpy as np
import pandas as pd

def abc_class(values, a=0.80, b=0.95):
    s = values.sort_values(ascending=False)
    start = (s.cumsum() - s) / s.sum()          # cumulative share BEFORE this item
    cls = np.where(start < a, "A", np.where(start < b, "B", "C"))
    return pd.Series(cls, index=s.index).reindex(values.index)

juice = pd.DataFrame({"sku": [f"J{i}" for i in range(1, 11)],
                      "sales": [400, 200, 150, 80, 60, 45, 30, 20, 10, 5],
                      "gp": [80, 30, 15, 36, 24, 21, 6, 12, 1, 0.5]}).set_index("sku")
juice["abc"] = abc_class(juice.sales) + abc_class(juice.gp)
print(juice.abc.to_dict())
# {'J1': 'AA', 'J2': 'AA', 'J3': 'AB', 'J4': 'AA', 'J5': 'BA', 'J6': 'BA', 'J7': 'BC', 'J8': 'CB', 'J9': 'CC', 'J10': 'CC'}
```

## 6. Open-data case study

UCI Online Retail II: Pareto on `StockCode` by revenue (Quantity × Price) after removing cancellations (`Invoice` starting with "C") and non-product codes (POST, M, DOT, BANK CHARGES). Expect a very long tail (thousands of codes). Then flag codes with no sale in the last 13 weeks of the data as "dead" (no stock data exists: treat this as "inactive SKUs"). Dunnhumby version with margins: [`../04-case-studies/dunnhumby-assortment-rationalization.md`](../04-case-studies/dunnhumby-assortment-rationalization.md).

```python
import pandas as pd
u = pd.read_csv("online_retail_II.csv", parse_dates=["InvoiceDate"], encoding="ISO-8859-1")
u = u[~u.Invoice.astype(str).str.startswith("C") & (u.Quantity > 0) & (u.Price > 0)]
u = u[~u.StockCode.astype(str).isin(["POST", "M", "DOT", "BANK CHARGES", "C2", "D"])]
u["revenue"] = u.Quantity * u.Price
rev = u.groupby("StockCode").revenue.sum().sort_values(ascending=False)
cum = rev.cumsum() / rev.sum()
print("SKUs:", len(rev), "| % of SKUs for 80% of revenue:", round((cum <= 0.8).mean() * 100, 1))
last = u.InvoiceDate.max()
inactive = u.groupby("StockCode").InvoiceDate.max().lt(last - pd.Timedelta(weeks=13)).mean()
print("% SKUs inactive in last 13 weeks:", round(inactive * 100, 1))
```

## 7. Examples by retail type

| Type | ABC nuance |
|---|---|
| Grocery | Run per sub-category; A items get safety stock for 98-99% service |
| Pharmacy | Rx tail is required; run ABC on front shop only for range decisions |
| Electronics | Run on margin incl. attach/warranty; lifecycle stage matters more than tail position |
| Fashion | ABC on options (style-colour) per season; dead stock = end-of-season carry-over |
| DIY | Long tail normal; use GP and "project criticality" flag before delisting |

## 8. Common mistakes

- Classifying across the whole store instead of within category: all baby items become C next to rice.
- Using 4 weeks of data: seasonal items look like C or dead.
- Treating every C as a delist: C items with unique attributes or high exclusivity may carry baskets.
- Ignoring stock value: 200 "slow" SKUs with 50 SAR stock each matter less than 5 SKUs with 40,000 SAR each.

## 9. Claude-ready prompt

Use the skill [`skills/abc-slow-movers/SKILL.md`](skills/abc-slow-movers/SKILL.md).
