# ABC / XYZ Classification | تصنيف ABC و XYZ

> **ملخص بالعربي:** ABC يرتب المنتجات حسب القيمة (مبيعات أو ربح)، وXYZ حسب ثبات الطلب (معامل الاختلاف CV = الانحراف المعياري ÷ المتوسط). الدمج يعطي 9 خانات، لكل خانة سياسة توريد مختلفة: AX توريد آلي بمخزون أمان صغير، AZ يحتاج مراجعة يدوية، CZ مرشح للحذف أو الطلب عند الحاجة. انتبه: منتجات رمضان تظهر "Z" لأنها موسمية، لكنها متوقعة، فاحسب CV بعد إزالة الموسمية.

## 1. Concept

- **ABC** answers "how much does this item matter?" Sort items by annual value (net sales, GP, or cost of goods for inventory work). An item takes the class of the band its cumulative share **starts** in: A < 80%, B 80-95%, C the rest. Same rule as [`../07-data-analysis-and-kpis/02-pareto-abc-slow-movers-dead-stock.md`](../07-data-analysis-and-kpis/02-pareto-abc-slow-movers-dead-stock.md).
- **XYZ** answers "how predictable is it?" CV = standard deviation of demand per period ÷ mean demand per period.
  - X: CV < 0.5 (stable)
  - Y: 0.5 ≤ CV < 1.0 (variable)
  - Z: CV ≥ 1.0 (erratic or intermittent)

  The thresholds are conventions; set them so that roughly 50-70% of value lands in X for grocery.
- **Period choice:** weekly for replenishment at store level; daily CV is noisier. Use the **level you order at**. Chain-level demand is much smoother than store-level demand. In the synthetic dataset, 51 SKUs at chain level give 46 X / 4 Y / 1 Z, but the same SKUs at store × SKU level give 456 X / 27 Y / 27 Z.

## 2. Worked example (synthetic, grocery, 26 weeks)

| SKU | Annual net sales SAR | Cum. share at end | Mean units/wk | SD | CV | ABC | XYZ | Cell |
|---|---|---|---|---|---|---|---|---|
| Rice 5 kg | 410,000 | 34.2% | 1,600 | 240 | 0.15 | A | X | AX |
| Sunflower oil 1.5 L | 265,000 | 56.2% | 900 | 250 | 0.28 | A | X | AX |
| Laban 1 L | 240,000 | 76.2% | 2,100 | 260 | 0.12 | A | X | AX |
| Dates 1 kg | 150,000 | 88.8% | 380 | 420 | 1.11 | A | Z | AZ |
| Tomato paste | 60,000 | 93.8% | 500 | 90 | 0.18 | B | X | BX |
| Saffron 1 g | 30,000 | 96.2% | 40 | 22 | 0.55 | B | Y | BY |
| Fruit cordial 710 ml | 25,000 | 98.3% | 260 | 330 | 1.27 | C | Z | CZ |
| Quinoa 500 g | 12,000 | 99.3% | 60 | 21 | 0.35 | C | X | CX |
| Party cups | 5,000 | 99.8% | 30 | 48 | 1.60 | C | Z | CZ |
| Gluten-free pasta | 3,000 | 100% | 12 | 15 | 1.25 | C | Z | CZ |

Total 1,200,000 SAR. Dates start at 76.2% (< 80%), so they are A. Saffron starts at 93.8% (< 95%), so it is B. The cordial starts at 96.2%, so it is C.

**Reading:**
- Dates and fruit cordial are "Z" only because of Ramadan. Their demand is predictable from the Hijri calendar.
- Deseasonalize first: CV of (actual ÷ seasonal index). If that drops below 0.5 they behave as X with a seasonal profile. Plan them with a seasonal build (see [`06-forecasting-for-replenishment.md`](06-forecasting-for-replenishment.md)), not with a high permanent safety stock.
- Party cups and gluten-free pasta are genuine CZ. Party cups are event-driven (Eid, graduations), and gluten-free pasta is a niche with few buyers.

## 3. Policy matrix

| | X (stable) | Y (variable) | Z (erratic) |
|---|---|---|---|
| **A** | Auto-replenish, tight SS, frequent deliveries, VMI candidate | Auto + seasonal/promo overlays, weekly forecast review | Planner checks every order; find the cause (promo, event, data error); supplier buffer stock |
| **B** | Auto, standard parameters | Auto, monthly review | Min/max with check; range in fewer stores |
| **C** | Auto, larger less frequent orders | Min/max, low service target | Order on demand, delist candidate, or range only in cluster stores |

Service targets by cell are in [`03-service-level.md`](03-service-level.md).

## 4. Excel

Data: `Items` table with columns SKU, Value, and 26 weekly columns W1:W26.

| Column | Formula |
|---|---|
| Mean | `=AVERAGE(Items[@[W1]:[W26]])` |
| SD | `=STDEV.S(Items[@[W1]:[W26]])` |
| CV | `=IFERROR([@SD]/[@Mean],99)` |
| Rank share start | `=(SUMIFS([Value],[Value],">"&[@Value]))/SUM([Value])` |
| ABC | `=IF([@[Rank share start]]<0.8,"A",IF([@[Rank share start]]<0.95,"B","C"))` |
| XYZ | `=IF([@CV]<0.5,"X",IF([@CV]<1,"Y","Z"))` |
| Cell | `=[@ABC]&[@XYZ]` |

"Rank share start" sums the value of all items strictly larger, so ties share a start. Count the matrix with `=COUNTIFS(Items[ABC],"A",Items[XYZ],"X")` and value with `SUMIFS`.

## 5. Python

```python
import pandas as pd
from inventory_tools import abc_xyz, POLICY

# weekly: one row per sku x week, zeros filled for weeks without sales
t = abc_xyz(weekly, item="sku", period="week", qty="units", value="sales_net")
t["policy"] = t["cell"].map(POLICY)
print(pd.crosstab(t.abc, t.xyz, values=t.value, aggfunc="sum", normalize=True).round(3))
```

**Deseasonalized CV**:

```python
# idx: seasonal index per week (e.g. Ramadan weeks 1.8, others 1.0) built from LY
weekly = weekly.merge(idx, on="week")
weekly["units_adj"] = weekly["units"] / weekly["index"]
t_adj = abc_xyz(weekly, qty="units_adj", value="sales_net")
```

Run on the synthetic data: `python code/inventory_tools.py --data ../07-data-analysis-and-kpis/data`.

## 6. SQL (SQLite, synthetic schema)

```sql
WITH wk AS (
  SELECT sku, week, SUM(units) AS u, SUM(sales_net) AS v
  FROM sales_weekly WHERE year = 2026 AND week BETWEEN 1 AND 26
  GROUP BY sku, week),
mu AS (SELECT sku, AVG(u) AS mean_u, SUM(v) AS value, COUNT(*) AS n FROM wk GROUP BY sku),
st AS (
  SELECT mu.sku, mu.value, mu.mean_u,
         SQRT(SUM((wk.u - mu.mean_u) * (wk.u - mu.mean_u)) / (mu.n - 1)) AS sd_u
  FROM wk JOIN mu USING (sku) GROUP BY mu.sku),
rk AS (
  SELECT *, (SUM(value) OVER (ORDER BY value DESC) - value) / SUM(value) OVER () AS start_share
  FROM st)
SELECT sku, ROUND(value) AS value, ROUND(sd_u / mean_u, 2) AS cv,
       CASE WHEN start_share < 0.8 THEN 'A' WHEN start_share < 0.95 THEN 'B' ELSE 'C' END ||
       CASE WHEN sd_u / mean_u < 0.5 THEN 'X' WHEN sd_u / mean_u < 1 THEN 'Y' ELSE 'Z' END AS cell
FROM rk ORDER BY value DESC;
```

Weeks with zero sales have no row in `sales_weekly`. If items can have zero weeks, build a calendar × SKU grid first, or CV is understated. `SQRT` needs SQLite ≥ 3.35 with math functions (DuckDB has `stddev_samp`).

## 7. Across formats (KSA examples)

| Format | Typical AX | Typical AZ / CZ | Note |
|---|---|---|---|
| Grocery | Milk, laban, water, rice | Dates, Ramadan drinks (seasonal Z), party goods | Deseasonalize Hijri events |
| Pharmacy | Paracetamol, baby formula | Flu/cold (winter Z), Hajj kits (Makkah/Madinah) | Expiry drives CZ policy |
| Electronics | Chargers, cables | New phone launches, TVs around White Friday | High value: AZ needs planner, not auto |
| Fashion | Basics (white thobes, socks) | Seasonal lines (one-time buy: use newsvendor) | XYZ on size level |
| DIY | Fasteners, paint whites | AC spare parts in summer, garden in winter | Long tail of CZ: central DC only |

## 8. Common mistakes

1. Computing CV on chain or monthly data and using it for store-level weekly orders.
2. Ignoring zero weeks (CV looks low; intermittent items look stable).
3. Treating seasonal items as erratic and giving them a year-round high safety stock.
4. Classifying on units: a 1 SAR item and a 2,000 SAR TV are not equal.
5. Never refreshing classes. Recompute quarterly, and before Ramadan.

## 9. Claude prompt

```
I uploaded weekly units and net sales per SKU for 26 weeks [sku, week, units,
sales_net]. Fill missing weeks with 0. Compute ABC on sales (start-of-band
rule, 80/95) and XYZ on weekly CV (0.5/1.0). Show the 3x3 matrix by SKU count
and by value share, list AZ items with likely causes, re-run XYZ after
dividing by this seasonal index [paste], and propose a replenishment policy per
cell. Don't invent data.
```

## Open data case

M5 (Walmart daily unit sales by item and store, 3 states): ideal for XYZ because many items are intermittent. Link: https://www.kaggle.com/c/m5-forecasting-accuracy. Compute CV at item × store × week, compare with item × total, and note how many items move from Z to X.
