# Forecasting for Replenishment | التنبؤ لأغراض التوريد

> **ملخص بالعربي:** التنبؤ للتوريد = خط الأساس × مؤشر الموسم × أثر العرض × أثر الأحداث. في السعودية والخليج يجب ربط "نفس الفترة من العام الماضي" بالتقويم الهجري، لأن رمضان والعيد يتقدمان حوالي 11 يومًا كل سنة ميلادية. للمنتج الجديد نتنبأ بالمقارنة مع منتج مشابه مع تعديل التوزيع والسعر. للمنتجات ذات الطلب المتقطع نستخدم طريقة Croston. ثم يتحول التنبؤ إلى طلب شراء: المستوى المستهدف − المخزون الحالي − الطلبيات المفتوحة. طرق التنبؤ الأساسية ودقتها موجودة في ملف التحليل داخل مجلد 07.

Methods and accuracy measures (naive, moving average, SES, regression, WAPE, bias) are in [`../07-data-analysis-and-kpis/analysis/forecasting-basics.md`](../07-data-analysis-and-kpis/analysis/forecasting-basics.md). This file covers how to turn a forecast into stock decisions.

## 1. The building blocks

```
Forecast(week) = Baseline × Seasonal/event index(week) × Promo uplift(week) × Distribution change
```

| Block | How to get it | Owner |
|---|---|---|
| Baseline | Median or exponentially smoothed sales of recent normal weeks, with OOS weeks removed (demand censoring) | Replenishment system |
| Seasonal index | Ratio of event week to normal weeks, averaged over 2-3 years and aligned on the **Hijri** calendar for Ramadan/Eid | Category + demand planning |
| Promo uplift | From past events with the same mechanic and depth ([`../09-promotions/03-baseline-and-uplift.md`](../09-promotions/03-baseline-and-uplift.md)) | Category |
| Distribution | Store count change, new listing, delisting, planogram change | Category |

The category manager owns the **inputs** that systems can't know: promo plans, new listings, planogram changes, competitor events. Most forecast errors in events come from missing inputs, not bad math.

## 2. Event indices from the synthetic data

Units ÷ median of normal weeks in the same year, averaged over 2025 and 2026 (synthetic):

| Event week | Baby care | Beverages | Dairy |
|---|---|---|---|
| Ramadan week 1 | 1.02 | 1.48 | 1.08 |
| Ramadan week 2 | 0.99 | 1.56 | 1.12 |
| Ramadan week 3 | 0.99 | 1.43 | 1.15 |
| Ramadan week 4 | 1.14 | 1.52 | 1.23 |
| Ramadan week 5 | 1.02 | 1.65 | 1.12 |
| Eid week | 1.09 | 0.93 | 0.82 |

Beverages run about 1.5× through Ramadan. Dairy peaks in week 4 and drops below normal in Eid week, when families travel or eat out. Order cuts for dairy must start before Eid, given the 1-2 day lead time and short shelf life.

```python
import pandas as pd

RAMADAN = {2025: range(9, 14), 2026: range(7, 12)}   # synthetic calendar weeks

def event_indices(sales, products, ramadan):
    d = sales.merge(products[["sku", "category"]], on="sku")
    w = d.groupby(["category", "year", "week"], as_index=False)["units"].sum()
    w["event"] = "normal"
    for y, wk in ramadan.items():
        for i, k in enumerate(wk):
            w.loc[(w.year == y) & (w.week == k), "event"] = f"ramadan_w{i+1}"
        w.loc[(w.year == y) & (w.week == max(wk) + 1), "event"] = "eid_week"
    base = w[w.event == "normal"].groupby(["category", "year"])["units"].median().rename("base")
    w = w.join(base, on=["category", "year"])
    w["index"] = w["units"] / w["base"]
    return (w[w.event != "normal"]
            .pivot_table(index="event", columns="category", values="index", aggfunc="mean").round(2))
```

For a real calendar, build a mapping table: `gregorian_date → hijri_date → event_name, event_day`. Take Ramadan/Eid dates from the official Umm al-Qura calendar, because the actual start depends on the moon sighting announcement. Join LY on `event_name + event_day`, not on calendar week. Ramadan 2026 began around 18 February; Ramadan 2027 is expected around 8 February.

**Indicative KSA event profiles** (direction and rough size; build your own from data):

| Category | Pre-Ramadan (2-3 wks before) | Ramadan | Last 10 nights | Eid | Summer | Back to school | National Day (23 Sep) / White Friday (Nov) |
|---|---|---|---|---|---|---|---|
| Rice, oil, flour, sugar | ↑↑ stock-up | ↑ | → | ↓ | → | → | → |
| Dates, juices, cordials, laban | ↑ | ↑↑ | ↑↑ | ↓ | Beverages ↑ (heat) | → | → |
| Confectionery, nuts, gifting | → | ↑ | ↑↑ | ↑↑ | ↓ | → | National Day themed ↑ |
| Baby care | → | → | → | → | → | → | White Friday multi-packs ↑ |
| Pharmacy (vitamins, digestion) | ↑ | ↑ | → | → | Sun care ↑ | Kids' vitamins ↑ | → |
| Electronics | → | ↑ (TVs, kitchen) | → | Gifting ↑ | AC/fans ↑↑ | Laptops/tablets ↑↑ | ↑↑↑ |
| Fashion | → | ↑ (Eid outfits) | ↑↑ | Peak before Eid | Travel ↑ | Uniforms ↑↑ | National Day green ↑ |
| DIY / home | Home prep ↑ | → | → | → | AC parts, cooling ↑ | Desks, storage ↑ | Discount events ↑ |

Full calendar and category effects are in [`../13-seasonality-gcc/`](../13-seasonality-gcc/).

## 3. Worked example: Ramadan + promo forecast and stock build (synthetic)

Juice 1 L at a DC:
- Baseline 400 cases/week.
- Ramadan index from the table: 1.48 / 1.56 / 1.43 / 1.52 / 1.65.
- Promo planned in Ramadan week 2 (uplift ×1.6 on top of season), Eid week index 0.93.
- Supplier lead time 2 weeks.

| Week | Index | Promo | Forecast cases | Order placed in week |
|---|---|---|---|---|
| R−2 | 1.00 | | 400 | R−4 |
| R−1 | 1.10 (pre-build in stores) | | 440 | R−3 |
| R1 | 1.48 | | 592 | R−2 |
| R2 | 1.56 | ×1.6 | 998 | R−1 |
| R3 | 1.43 | | 572 | R1 |
| R4 | 1.52 | | 608 | R2 |
| R5 | 1.65 | | 660 | R3 |
| Eid | 0.93 | | 372 | R4: cut the order **before** you see the drop |

- Ramadan total = 3,430 cases vs 2,000 normal: +71%.
- Agree volumes with the supplier 6-8 weeks before Ramadan. Supplier capacity is shared with every retailer.
- Allocate stock to stores by store-level Ramadan index, not by average. Neighbourhood stores spike more than mall stores at iftar time.

## 4. New products: forecast by analogy

Analog: a similar juice reached 300 units/week by week 8 in 40 stores at a reference price.
- The new item launches in 25 stores at a 10% higher price.
- Use elasticity −1.5 from the category ([`../08-pricing/01-price-elasticity.md`](../08-pricing/01-price-elasticity.md)).

Forecast at week 8 = 300 × (25/40) × 1.10^(−1.5) = 300 × 0.625 × 0.867 = **163 units/week**.

Initial stock: presentation stock (facings × depth) per store + 2 weeks of forecast. Review at 4/8/12 weeks ([`../07-data-analysis-and-kpis/03-new-product-performance.md`](../07-data-analysis-and-kpis/03-new-product-performance.md)) and replace the analog forecast with actuals after week 4.

## 5. Intermittent demand (slow movers)

For items with many zero periods (DIY spare parts, niche pharmacy, premium imports), averages mislead and SES chases spikes.

**Croston:** smooth separately the size of non-zero demands (z) and the interval between them (p); forecast per period = z / p. The SBA correction multiplies by (1 − α/2).

Example, 20 weeks of a DIY item:
```
0 0 3 0 0 0 2 0 4 0 0 0 0 3 0 0 1 0 0 2      (mean 0.75 per week)
```
- Croston (α = 0.1): 0.86/week.
- SBA: 0.86 × 0.95 = 0.82/week.

Use it for the stock level with the Poisson method in [`02-safety-stock-and-reorder-point.md`](02-safety-stock-and-reorder-point.md). Often the presentation stock is larger than the forecast need: then the question becomes range, not forecast.

```python
from inventory_tools import croston
f = croston([0,0,3,0,0,0,2,0,4,0,0,0,0,3,0,0,1,0,0,2], alpha=0.1)   # 0.86
f_sba = f * (1 - 0.1 / 2)                                            # 0.82
```

## 6. From forecast to order

1. Weekly forecast by SKU × store (or DC).
2. Convert to daily: weekly × weekday share. In KSA, Thursday and Friday are often 35-40% of the week; use your own shares.
3. Order-up-to level = forecast over (R + L) + safety stock ([`02-safety-stock-and-reorder-point.md`](02-safety-stock-and-reorder-point.md)). Use σ of forecast **error**, not of sales, once you have a forecast.
4. Suggested order = OUT − stock position, rounded to case pack, ≥ MOQ.
5. Check constraints: shelf life (cover ≤ sellable window), shelf capacity, supplier capacity in events.
6. Measure: WAPE and bias per category weekly; bias > ±10% for 4 weeks → fix inputs (promo, season, distribution).

**σ of forecast error** replaces σd: `σe = STDEV.S(actual − forecast)` over the last 13 weeks, divided by √7 for daily. A good forecast reduces σe below σd, and with it the safety stock. This is the money case for better forecasting.

Example (synthetic):
- σd = 35/day, σe = 24/day.
- SS at 95%, L = 5, no LT variability: 129 → 88 units, −32%.

## 7. Excel layout

| Col | Content | Formula |
|---|---|---|
| A | Week | |
| B | Baseline | `=MEDIAN(` last 8 normal weeks `)` |
| C | Event | from the Hijri mapping table: `=XLOOKUP(A2,Cal[week],Cal[event],"normal")` |
| D | Index | `=XLOOKUP(C2,Idx[event],Idx[index],1)` |
| E | Promo uplift | `=XLOOKUP(A2,Promo[week],Promo[uplift],1)` |
| F | Forecast | `=B2*D2*E2*$H$1` (H1 = distribution factor) |
| G | Actual | |
| H | Error | `=G2-F2` |
| | WAPE | `=SUMPRODUCT(ABS(H2:H53))/SUM(G2:G53)` |
| | Bias | `=SUM(H2:H53)/SUM(G2:G53)` (negative = over-forecast) |

## 8. Common mistakes

1. Comparing Ramadan 2026 to the same Gregorian weeks of 2025, which gives fake +50% and −30% swings.
2. Training the baseline on OOS weeks (censored demand), so the forecast gets lower every time you run out.
3. Promo uplift applied to an already event-inflated baseline (double counting), or forgetting the post-promo dip.
4. Not forecasting the end of an event: the post-Eid drop creates the biggest waste in fresh.
5. One forecast for all stores: allocation by average under-serves the peaky stores.
6. Using MAPE on slow movers (division by tiny actuals). Use WAPE.

## 9. Claude prompt

```
I uploaded weekly units by SKU and store for 2 years [sku, store_id, year,
week, units, oos_flag, promo_flag] and an event calendar [year, week, event]
where Ramadan/Eid are aligned to Hijri dates. Remove OOS weeks, build a
baseline (median of last 8 normal weeks), compute event indices per category,
estimate promo uplift by mechanic, then forecast the next 12 weeks including
the planned promos [paste]. Report WAPE and bias on the last 13 weeks,
forecast error SD, and the resulting safety stock vs the current one. Flag
SKUs where bias > 10%.
```

## Open data case

Rossmann (https://www.kaggle.com/c/rossmann-store-sales) has a promo flag, state and school holidays. Steps:
1. Pick 10 stores.
2. Baseline = median of non-promo, non-holiday weeks.
3. Compute the promo uplift and holiday indices.
4. Forecast the last 6 weeks with baseline × index × uplift.
5. Compare WAPE with seasonal naive.

Then replace "school holiday" with a synthetic Ramadan flag to practise the Hijri mapping.
