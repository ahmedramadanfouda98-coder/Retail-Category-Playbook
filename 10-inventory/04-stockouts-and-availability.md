# Stockouts and On-Shelf Availability | النفاد والتوفر على الرف

> **ملخص بالعربي:** النفاد له نوعان: نفاد في النظام (المخزون = صفر)، ونفاد على الرف (المنتج موجود في المخزن الخلفي أو مسجل خطأ في النظام لكنه غير موجود أمام العميل). الثاني غالبًا أكبر ولا تراه التقارير. احسب المبيعات المفقودة = المبيعات المعتادة × أيام النفاد، ثم وزّعها على سلوك المتسوق (بديل من نفس الفئة، تأجيل، أو شراء من منافس). اكتشف "المخزون الوهمي" عندما يكون الرصيد موجبًا والمبيعات صفر لعدة أيام لمنتج يبيع عادة. وحلل الأسباب: تشغيل الفرع، الطلب والتنبؤ، المستودع، المورد، أو البيانات.

## 1. Concept

| Term | Meaning | How measured |
|---|---|---|
| System OOS | On hand ≤ 0 (or below one unit) in the system | Daily stock snapshot |
| Store in-stock % | 1 − OOS SKU-store-days ÷ ranged SKU-store-days | System; weight by sales for the real picture |
| On-shelf availability (OSA) | Product present and saleable on the shelf when checked | Audits, shelf cameras, picker "not found" in online orders |
| Phantom stock | System shows stock, shelf has none (theft, damage, mis-scans, wrong location) | Zero-sales detection (section 4), cycle counts |
| Lost sales | Demand not converted because of OOS | Baseline × OOS time × share not recovered |

The gap between system in-stock (often 96-98%) and real OSA (often several points lower) is store execution and data accuracy. More safety stock does not fix it.

## 2. Worked example: lost sales (synthetic)

Laban 1 L, an A item in dairy:
- Baseline 18 units/store/day
- Shelf price 6.90 incl. VAT, so net 6.00
- Cost 4.50, unit margin 1.50
- Out of stock 30 store-days this week (12 stores × 2.5 days)

Shopper reaction shares are assumptions. Measure your own with loyalty data or a survey; published studies vary by category and country.

| Reaction | Share | Units (of 540) | Effect on store |
|---|---|---|---|
| Substitute in category (other size/brand) | 45% | 243 | Sale kept; substitute margin 1.40 vs 1.50 → −24.3 SAR |
| Delay purchase to next trip | 20% | 108 | Mostly recovered |
| Buy elsewhere / don't buy | 35% | 189 | Lost: 189 × 1.50 = −283.5 SAR GP |

- Weekly GP loss = **307.8 SAR**, i.e. **≈ 16,000 SAR/yr** for one SKU, before the basket effect.
- Shoppers who go to a competitor for laban may buy their whole basket there. If 10% of the 189 lost units were trips with a 120 SAR basket at a 20% margin, add 189 × 10% × 24 = 454 SAR/week.
- Gross lost sales (all 540 units × 6.00 = 3,240 SAR) is what to report to the supplier. The store's own loss is the net figure above.

## 3. Root-cause tree

```mermaid
flowchart TD
  OOS[Shelf empty] --> Q1{System stock > 0?}
  Q1 -- Yes --> Q2{In backroom?}
  Q2 -- Yes --> R1[Shelf replenishment: shift timing, staffing, shelf too small]
  Q2 -- No --> R2[Phantom stock: theft, damage, wrong receipt, mis-scan -> count and correct]
  Q1 -- No --> Q3{Store ordered on time and enough?}
  Q3 -- No --> R3[Store ordering / forecast / parameters: SS, presentation stock, promo uplift missing]
  Q3 -- Yes --> Q4{DC had stock?}
  Q4 -- Yes --> R4[DC picking / transport / delivery schedule]
  Q4 -- No --> Q5{Supplier delivered PO in full and on time?}
  Q5 -- No --> R5[Supplier fill rate / OTIF -> scorecard, penalties]
  Q5 -- Yes --> R6[DC ordering: forecast or parameters too low]
```

Typical split in a synthetic audit of 200 OOS incidents:
- Store shelf replenishment 35%
- Store ordering/parameters 25%
- DC 20%
- Supplier 15%
- Phantom/data 5%

Your split decides who must act. Don't open a supplier fight when 60% is in-store.

## 4. Phantom stock detection

If an item normally sells λ units/day in a store and has positive system stock, the chance of seeing N consecutive zero-sale days by luck (Poisson) is e^(−λN).

| λ (units/day) | P(2 zero days) | P(3 zero days) | Days of zeros to flag at 1% |
|---|---|---|---|
| 3.0 | 0.25% | 0.01% | 2 |
| 1.0 | 13.5% | 5.0% | 5 |
| 0.4 | 44.9% | 30.1% | 12 |

Exclude days when the store was closed or the item was blocked. Send flagged SKU-stores to store teams for a count; correct stock and place an order the same day.

```python
import numpy as np, pandas as pd

def phantom_candidates(daily: pd.DataFrame, min_rate=0.5, alpha=0.01) -> pd.DataFrame:
    """daily: store_id, sku, date, units, on_hand (end of day). Sorted by date."""
    daily = daily.sort_values(["store_id", "sku", "date"]).copy()
    rate = (daily[daily.on_hand > 0].groupby(["store_id", "sku"]).units.mean()
            .rename("rate"))
    daily = daily.join(rate, on=["store_id", "sku"])
    zero_with_stock = (daily.units == 0) & (daily.on_hand > 0)
    # length of current run of zero-sale days with stock
    grp = (~zero_with_stock).groupby([daily.store_id, daily.sku]).cumsum()
    daily["zero_run"] = zero_with_stock.groupby([daily.store_id, daily.sku, grp]).cumsum()
    last = daily.groupby(["store_id", "sku"]).tail(1)
    last = last[last.rate >= min_rate].copy()
    last["p_by_chance"] = np.exp(-last.rate * last.zero_run)
    return last[last.p_by_chance < alpha].sort_values("p_by_chance")
```

Equivalent in SQL: compute the rate in a CTE, and the zero run with a gaps-and-islands window (`ROW_NUMBER()` difference).

## 5. Lost sales from the synthetic data (SQLite)

Weekly data with an `oos_flag` per store × SKU × week:

```sql
WITH base AS (
  SELECT sku, store_id, AVG(units) AS base_units, AVG(sales_net*1.0/NULLIF(units,0)) AS net_price
  FROM sales_weekly
  WHERE year = 2026 AND week BETWEEN 8 AND 20 AND oos_flag = 0 AND promo_flag = 0
  GROUP BY sku, store_id),
oos AS (
  SELECT s.sku, s.store_id, s.week, s.units
  FROM sales_weekly s
  WHERE s.year = 2026 AND s.week BETWEEN 8 AND 20 AND s.oos_flag = 1)
SELECT p.category,
       COUNT(*) AS oos_store_weeks,
       ROUND(SUM(MAX(b.base_units - o.units, 0))) AS lost_units_gross,
       ROUND(SUM(MAX(b.base_units - o.units, 0) * b.net_price)) AS lost_sales_gross_sar
FROM oos o JOIN base b USING (sku, store_id) JOIN products p USING (sku)
GROUP BY p.category ORDER BY lost_sales_gross_sar DESC;
```

Result on the synthetic data: Dairy 56 OOS store-weeks, ≈ 62,900 SAR gross lost sales in 13 weeks; Baby care ≈ 51,500; Beverages ≈ 33,300. The window includes Ramadan weeks (7-11 in 2026), so a better baseline uses the same Hijri weeks LY. Then apply the reaction shares from section 2 to get the net loss.

Excel: `Lost = MAX(0, AVERAGEIFS(Units, SKU, x, Store, y, OOS, 0, Promo, 0) - Units)` on OOS rows, then `SUMIFS` by category.

## 6. Weekly OOS routine (category manager)

1. **Sunday:** top 20 SKUs by gross lost sales last week (sales-weighted, not count).
2. Split by cause using the tree; the inventory/supply team fills in the DC and supplier legs.
3. Assign actions:
   - Store ops: shelf capacity, replenishment shift.
   - Replenishment: parameters, promo uplift loaded.
   - Buyer: supplier fill rate.
4. **Thursday:** check the same 20 again; carry over what is not fixed.
5. **Monthly:** sales-weighted OSA trend by category in the review pack ([`../07-data-analysis-and-kpis/workflow-and-review-templates.md`](../07-data-analysis-and-kpis/workflow-and-review-templates.md)).

## 7. Prevention levers by root cause

| Cause | Lever | Example target |
|---|---|---|
| Shelf too small | Shelf capacity ≥ 1.5 × (case pack + daily sales × days between fills) | Planogram rule |
| Store parameters | Presentation stock + SS by ABC; refresh before Ramadan | Monthly parameter review |
| Promo | Load uplift into forecast 3-6 weeks ahead; pre-allocate stock; secondary display stock separate from shelf | Promo OSA ≥ 97% |
| DC | DC CSL 98-99% on A items; daily delivery for fresh | |
| Supplier | Fill rate ≥ 98% (units), OTIF ≥ 95%, penalties or rebates | Scorecard |
| Phantom | Zero-sales alerts, cycle counts on high-shrink SKUs | Alerts closed in 24 h |

## 8. Across formats

- **Grocery (KSA):** Thursday/Friday evening peaks, and the last 10 nights of Ramadan, empty shelves fastest. Plan an extra fill shift and secondary display stock for dates, laban, water, juices.
- **Pharmacy:** OOS on chronic medicine sends the patient to another pharmacy for months. Track "unfulfilled prescriptions" and offer next-day delivery from another branch.
- **Electronics:** online OOS matters most. "Notify me" requests are a free lost-demand measure.
- **Fashion:** OOS = broken size run. Rebalance sizes across stores weekly.
- **DIY / home:** project items (cement + tile adhesive + grout). Measure OOS on bundles, not single SKUs.
- **E-commerce (all formats):** substitution rate and "item not found" by picker are the OSA measure. A high substitution rate on A items is an early OOS warning for stores.

## 9. Common mistakes

1. Counting OOS by SKU number instead of by lost sales.
2. Using sales during OOS weeks as "demand" for forecasts (demand censoring). The forecast shrinks and OOS gets worse.
3. Assuming the supplier is the cause without the root-cause split.
4. Fixing phantom stock with extra orders instead of a count.
5. Reporting 98% in-stock while the shelf audit shows 91%.

## 10. Claude prompt

```
I uploaded daily store x SKU data [store_id, sku, date, units, on_hand,
promo_flag] and product data [sku, category, net_price, unit_cost, abc].
1) Compute system in-stock % and sales-weighted in-stock by category.
2) Estimate gross lost sales on OOS days using the median of non-promo,
non-OOS days in the prior 4 weeks for the same weekday.
3) Flag phantom stock: positive on_hand with a run of zero-sale days where
P = exp(-rate x run) < 1%.
4) Rank the top 20 SKU-stores by lost sales and suggest the likely cause
category (store, ordering, DC, supplier, data) with evidence.
State assumptions; don't invent data.
```

## Open data case

M5 (https://www.kaggle.com/c/m5-forecasting-accuracy) has no stock data, but long runs of zeros in normally selling items are a classic sign of stockouts or delisting. Apply the phantom/zero-run logic to item × store daily sales and estimate how much "zero demand" is likely OOS. Then compare forecast accuracy with and without those days.
