# Baseline & Uplift | خط الأساس وقياس الزيادة

> **ملخص بالعربي:** خط الأساس هو ما كان سيُباع لو لم يكن هناك عرض. الزيادة الحقيقية = مبيعات العرض − خط الأساس. الخطأ الأشهر هو مقارنة أسبوع العرض بأسبوع ضعيف قبله، أو تجاهل الموسم (رمضان مثلًا يرفع المبيعات بدون عرض). الملف يشرح 4 طرق لحساب خط الأساس، وطريقة "متاجر الاختبار مقابل متاجر المقارنة" وهي الأدق، مع حساب انخفاض ما بعد العرض (تخزين العميل)، ودراسة تطبيقية على بيانات Rossmann بكود Python وSQL.

---

## 1. Concept note

- **Baseline** = expected sales without the promotion, in the same weeks, same stores, same season.
- **Uplift %** = `promo units / baseline units − 1`
- **Incremental units** = `promo units − baseline units`
- **Post-promo dip** = units below baseline in the 1-4 weeks after the promo (shoppers stocked up).
- **Net incremental units** = incremental units − post-promo dip − cannibalized units (see [`04-cannibalization-and-halo.md`](04-cannibalization-and-halo.md)).

---

## 2. Worked example (synthetic): orange juice 1.4 L, weekly units, cluster of 20 stores

| Week | 1 | 2 | 3 | 4 | **5 (promo)** | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Units TY | 1,950 | 2,020 | 1,980 | 2,050 | **5,200** | 1,700 | 1,700 | 1,990 |
| Units LY (no promo) | 1,880 | 1,920 | 1,890 | 1,910 | 1,850 | 1,900 | 1,870 | 1,880 |

### Method 1: pre-period average (simple, common)

`Baseline = AVERAGE(weeks 1-4) = 8,000 / 4 = 2,000` → uplift = 5,200/2,000 − 1 = **+160%**, incremental = 3,200.

Weakness: ignores seasonality and trend. Never use it across Ramadan or month-end salary weeks.

### Method 2: last year same week × trend

`Trend = TY weeks 1-4 / LY weeks 1-4 = 8,000 / 7,600 = 1.053`
`Baseline = LY week 5 × trend = 1,850 × 1.053 = 1,947` → uplift **+167%**, incremental 3,253.

Weakness: LY must be clean (no promo in that week) and Ramadan/Eid must be aligned by Hijri date, not by week number.

### Method 3: rolling median of clean weeks

Clean weeks = no promo and not within 2 weeks after a promo. Median of weeks 1, 2, 3, 4, 8 = **1,990** → uplift +161%.

Medians resist outliers (stock-outs, data glitches). Good default for automated dashboards.

### Method 4: model-based

Fit `ln(units) = a + E·ln(price) + b·promo + seasonal dummies` (see [`../08-pricing/01-price-elasticity.md`](../08-pricing/01-price-elasticity.md)). Baseline = model prediction with promo = 0 at regular price. Best when you have ≥ 2 years of weekly data.

### Post-promo dip

Weeks 6 and 7 are 300 below a 2,000 baseline each: **dip = 600 units**.
`Pantry-loading ratio = 600 / 3,200 = 19%`. Net incremental units = 3,200 − 600 = **2,600** (before cannibalization).

Typical: low for perishables (fresh milk, bread: 0-10%), high for storable items (rice, detergent, tissue, canned goods: 20-40%).

---

## 3. Test vs control (difference-in-differences): the gold standard

Run the promo in **test stores**; similar **control stores** run no promo. Compare the change in both.

| | Pre-period avg/week | Promo week | Change |
|---|---|---|---|
| Test stores (10) | 10,000 | 24,000 | +140% |
| Control stores (10) | 9,500 | 10,450 | +10% |

`Expected test sales without promo = 10,000 × (10,450 / 9,500) = 11,000`
`Incremental = 24,000 − 11,000 = 13,000` → true uplift **+118%**, not +140%. The 10% market lift (weather, payday) was not caused by the promo.

### How to pick control stores

1. Same format and size band; same region or climate.
2. Correlation of weekly sales with test stores ≥ 0.8 over the last 26 weeks.
3. Similar shopper mix (nationality mix and income matter in GCC: expat-heavy vs Saudi-family neighborhoods behave differently in Ramadan).
4. No local disruption (new competitor opening, road works).

---

## 4. Excel template

Sheet `Weekly` (one row per week): `A Week | B Units | C PromoFlag | D LY_Units | E LY_PromoFlag | F PostPromoFlag`

| Calc | Formula |
|---|---|
| Pre-period average (4 clean weeks before row 6) | `=AVERAGEIFS(B2:B5,C2:C5,0,F2:F5,0)` |
| Trend factor | `=SUM(B2:B5)/SUM(D2:D5)` |
| LY-based baseline | `=D6*H2` (H2 = trend factor) |
| Median of clean weeks (Excel 365) | `=MEDIAN(FILTER(B2:B53,(C2:C53=0)*(F2:F53=0)))` |
| Uplift % | `=B6/G6-1` (G6 = chosen baseline) |
| Incremental units | `=B6-G6` |
| Post-promo dip (2 weeks) | `=MAX(0,2*G6-SUM(B7:B8))` |
| Pantry-loading ratio | `=I6/(B6-G6)` |

DiD block:

| Calc | Formula |
|---|---|
| Control factor | `=Control_Promo/Control_Pre` |
| Expected test | `=Test_Pre*Control_factor` |
| Incremental | `=Test_Promo-Expected_test` |
| True uplift | `=Test_Promo/Expected_test-1` |

---

## 5. Python: baseline functions

```python
import pandas as pd

def baselines(weekly, promo_week, n_pre=4, post_exclude=2):
    """weekly: DataFrame indexed by week number with columns units, promo, units_ly.
    Returns the four baselines (model-based is in the pricing file)."""
    w = weekly.copy()
    w["post"] = w["promo"].shift(1, fill_value=0).astype(bool) | \
                w["promo"].shift(2, fill_value=0).astype(bool)
    clean = w[(w.promo == 0) & (~w.post)]
    pre = clean.loc[:promo_week - 1].tail(n_pre)
    trend = pre.units.sum() / w.loc[pre.index, "units_ly"].sum()
    window = clean.loc[promo_week - 6: promo_week + 6]
    return {
        "pre_avg": pre.units.mean(),
        "ly_x_trend": w.loc[promo_week, "units_ly"] * trend,
        "clean_median": window.units.median(),
    }

def uplift_report(weekly, promo_week, baseline, dip_weeks=2):
    promo_units = float(weekly.loc[promo_week, "units"])
    after = weekly.loc[promo_week + 1: promo_week + dip_weeks, "units"]
    dip = max(0.0, float(baseline * len(after) - after.sum()))
    inc = promo_units - baseline
    return {"uplift_pct": round((promo_units / baseline - 1) * 100, 1),
            "incremental": round(inc), "dip": round(dip),
            "pantry_ratio": round(dip / inc, 2) if inc > 0 else None,
            "net_incremental": round(inc - dip)}

w = pd.DataFrame({
    "units":    [1950, 2020, 1980, 2050, 5200, 1700, 1700, 1990],
    "promo":    [0, 0, 0, 0, 1, 0, 0, 0],
    "units_ly": [1880, 1920, 1890, 1910, 1850, 1900, 1870, 1880],
}, index=range(1, 9))
b = baselines(w, promo_week=5)
print({k: round(v) for k, v in b.items()})      # pre_avg 2000, ly_x_trend 1947, clean_median 1990
print(uplift_report(w, 5, b["pre_avg"]))         # uplift 160%, dip 600, net 2600

def did(test_pre, test_promo, ctrl_pre, ctrl_promo):
    expected = test_pre * ctrl_promo / ctrl_pre
    return {"expected": expected, "incremental": test_promo - expected,
            "uplift_pct": round((test_promo / expected - 1) * 100, 1)}

print(did(10000, 24000, 9500, 10450))            # uplift 118.2%
```

---

## 6. Open-data case study: promo uplift on Rossmann Store Sales

**Data:** `train.csv` (Store, DayOfWeek, Date, Sales, Customers, Open, Promo, StateHoliday, SchoolHoliday), `store.csv` (StoreType, Assortment, CompetitionDistance, Promo2...).

**Question:** how much do promo days lift sales and customers, and does it differ by store type?

**Steps**

1. Keep `Open == 1` and `Sales > 0`. Drop `StateHoliday != '0'` days (holiday effect would pollute the comparison).
2. Rossmann promotions run on weekdays, so compare promo vs non-promo **on the same weekday** for each store (controls for the day-of-week pattern).
3. Uplift per store-weekday = mean sales on promo days / mean sales on non-promo days − 1. Average across weekdays per store.
4. Split sales uplift into **customers uplift** (traffic) and **average ticket uplift** (`Sales/Customers`).
5. Join `store.csv`: compare by `StoreType` and `Assortment`; correlate uplift with `CompetitionDistance`.
6. Check the day after a promo run ends for a dip.

```python
import pandas as pd

train = pd.read_csv("train.csv", parse_dates=["Date"], dtype={"StateHoliday": str})
store = pd.read_csv("store.csv")

d = train[(train.Open == 1) & (train.Sales > 0) & (train.StateHoliday == "0")].copy()
d = d[d.DayOfWeek <= 5]                                     # promo runs Mon-Fri
d["Ticket"] = d.Sales / d.Customers

g = (d.groupby(["Store", "DayOfWeek", "Promo"])[["Sales", "Customers", "Ticket"]]
       .mean().unstack("Promo"))
up = pd.DataFrame({
    "sales_uplift":    g[("Sales", 1)] / g[("Sales", 0)] - 1,
    "customer_uplift": g[("Customers", 1)] / g[("Customers", 0)] - 1,
    "ticket_uplift":   g[("Ticket", 1)] / g[("Ticket", 0)] - 1,
}).groupby("Store").mean()

res = up.join(store.set_index("Store"))
print(res.groupby("StoreType")[["sales_uplift", "customer_uplift", "ticket_uplift"]]
         .mean().mul(100).round(1))
print("Corr uplift vs competition distance:",
      round(res.sales_uplift.corr(res.CompetitionDistance), 3))
```

SQL version (any engine with window functions):

```sql
WITH d AS (
  SELECT Store, DayOfWeek, Promo, Sales, Customers
  FROM train
  WHERE Open = 1 AND Sales > 0 AND StateHoliday = '0' AND DayOfWeek <= 5
), m AS (
  SELECT Store, DayOfWeek,
         AVG(CASE WHEN Promo = 1 THEN Sales END)     AS sales_promo,
         AVG(CASE WHEN Promo = 0 THEN Sales END)     AS sales_base,
         AVG(CASE WHEN Promo = 1 THEN Customers END) AS cust_promo,
         AVG(CASE WHEN Promo = 0 THEN Customers END) AS cust_base
  FROM d GROUP BY Store, DayOfWeek
)
SELECT s.StoreType,
       AVG(sales_promo / sales_base - 1) AS sales_uplift,
       AVG(cust_promo  / cust_base  - 1) AS customer_uplift
FROM m JOIN store s ON s.Store = m.Store
GROUP BY s.StoreType
ORDER BY sales_uplift DESC;
```

**What to look for and write up**

- Sales uplift splits into traffic and ticket. If customers rise much more than ticket, promotions bring trips: valuable for a traffic strategy.
- Store types with high uplift and high base sales get priority for promo stock allocation.
- Weak uplift where competition is far away suggests captive shoppers: promote less there.
- Chart: bar of sales uplift by StoreType, stacked into customer and ticket parts. Box plot of store-level uplift to show spread.

---

## 7. Examples by retail type

| Type | Baseline challenge | Approach |
|---|---|---|
| Grocery | Weekly seasonality, Ramadan, salary week | LY × trend aligned by Hijri calendar; DiD for big tests |
| Pharmacy | Seasonal illness (flu season Nov-Feb), low weekly volumes per SKU | Aggregate to sub-category or store cluster; use 8-12 weeks pre |
| Electronics | Launch cycles, price erosion, lumpy sales | Use category baseline and share, not SKU units; control stores |
| Fashion | Every item has a lifecycle; no stable baseline | Compare sell-through curves vs similar items/seasons |
| DIY | Weather and project seasons | Weather-adjusted LY; regional control stores |

## 8. Common mistakes

- Using the week right before the promo as baseline when it was a weak or out-of-stock week.
- Calling post-promo weeks "normal" and including them in the next baseline: the baseline erodes after every promo.
- Measuring units sold into stores (shipments) instead of POS sales.
- Ignoring stock-outs during the promo: the true demand was higher, and the baseline after may be distorted.
- Reporting uplift % without incremental units and margin. "+300%" on 20 units is irrelevant.

## 9. Claude-ready prompt

```
Role: promo effectiveness analyst.
Input: weekly table [week, sku, store_cluster, units, promo_flag,
units_ly, ly_promo_flag, stock_out_flag]. Hijri-aligned season flags if
available.
Tasks:
1. For each promo event (consecutive promo weeks per SKU), compute
   baselines: 4-week clean pre-average, LY x trend, clean median of +/-6
   weeks. Choose the median as default; show all three.
2. Uplift %, incremental units, 2-week post-promo dip, pantry-loading
   ratio, net incremental units.
3. Flag events with stock-outs or with seasonal overlap (unreliable).
4. If test/control columns exist, compute difference-in-differences.
Output: event table sorted by net incremental units, then 3 insights on
which SKUs/mechanics give genuine increments.
```

## 10. Practice questions

1. Pre-average 800, promo 2,000, next two weeks 650 and 700. Net incremental? → Incremental 1,200; dip = 1,600 − 1,350 = 250; net 950.
2. Test stores +60%, control +15% over the same weeks (same pre-levels). True uplift? → 1.60/1.15 − 1 = 39%.
3. Why is LY-based baseline risky for a promo in Ramadan? → Ramadan moves ~11 days per year; LY's same week may not have been Ramadan.

## Sources (links only)

- Rossmann data: https://www.kaggle.com/c/rossmann-store-sales
- Difference-in-differences overview (Wikipedia): https://en.wikipedia.org/wiki/Difference_in_differences
