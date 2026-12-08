# Promo Calendar | تقويم العروض

> **ملخص بالعربي:** تقويم العروض هو خطة 52 أسبوعًا تحدد أي فئة وأي منتج يدخل العرض، متى، بأي آلية، ومن يموّل. يبدأ بالمواسم الكبرى في الخليج (رمضان، العيدين، اليوم الوطني، العودة للمدارس، الجمعة البيضاء)، ثم توزيع "خانات" النشرة على الفئات حسب دورها، مع قواعد مثل ألا يدخل نفس المنتج العرض أكثر من مرة كل 6–8 أسابيع. الملف فيه قالب Excel، جدول المهل الزمنية، وكود Python لاكتشاف التعارضات.

---

## 1. Concept note

A promo calendar turns strategy into weekly slots. It aligns category, marketing, supply chain and suppliers. Without it, promotions are driven by whichever supplier calls first.

### Building blocks

1. **Event layer**: national and religious events, school calendar, salary dates, retailer anniversaries.
2. **Vehicle layer**: weekly/bi-weekly flyer, app/website deals, in-store gondola ends, loyalty offers, retail media.
3. **Slot layer**: how many flyer slots and gondola ends each category gets per cycle, tied to its role and sales share.
4. **Item layer**: which SKUs, mechanic, depth, funding, forecast.

### Slot allocation rule (example)

`Category slots per cycle = Total slots × (0.5 × category sales share + 0.5 × role weight share)`

Role weights: Destination 3, Routine 2, Seasonal 2 (in season) / 0 (out of season), Convenience 1.

### Promo intensity guardrails (indicative)

| Category role | Max share of category sales on promo | Max weeks on promo per SKU per year | Min gap between promos on same SKU |
|---|---|---|---|
| Destination | 30-40% | 12-16 | 3-4 weeks |
| Routine | 20-30% | 8-12 | 6 weeks |
| Seasonal | 40-60% in season | n/a | per season plan |
| Convenience | 5-15% | 4-6 | 8+ weeks |

If an SKU is on promotion more than ~30% of weeks, shoppers learn to wait, and the promo price becomes the real price.

---

## 2. Saudi/GCC event layer (dates move each Gregorian year)

| Event | Approx. timing | Promo focus | Lead time for supplier deal |
|---|---|---|---|
| Pre-Ramadan stock-up | 2-3 weeks before Ramadan | Staples, dates, oats, vermicelli, juice concentrates, cooking cream, rice, oil | 12-16 weeks |
| Ramadan | 29-30 days (Hijri month 9) | Iftar/suhoor, beverages, sweets ingredients, kitchen appliances, home textiles | 12-16 weeks |
| Eid al-Fitr | End of Ramadan, ~3-4 days | Fashion, kids wear, perfumes, chocolates, gifting, toys | 12 weeks |
| Hajj season & Eid al-Adha | Dhul Hijjah | Meat, BBQ, spices, rice, disposables, travel items | 10-12 weeks |
| Summer / school holidays | Jun-Aug | Beverages, ice cream, travel, sun care, kids activities | 8-10 weeks |
| Back to school | Aug (KSA term usually starts late Aug) | Stationery, bags, lunch boxes, uniforms, laptops/tablets, snacks | 10-12 weeks |
| Saudi National Day | 23 September | Green-themed offers, electronics, fashion, gifting | 8 weeks |
| Founding Day (KSA) | 22 February | Heritage-themed promotions | 6-8 weeks |
| White Friday / Black Friday / 11.11 | November | Electronics, appliances, fashion, beauty, online deals | 10-12 weeks |
| Winter season | Dec-Feb | Heaters, blankets, soups, hot beverages, camping (desert) | 8 weeks |
| Salary week | ~27th each Gregorian month (KSA) | Weekly flyer anchors, bulk packs | Normal cycle |

Details per category: [`../13-seasonality-gcc/`](../13-seasonality-gcc/).

### Lead time backward plan (for a Ramadan flyer, week R = Ramadan week 1)

| Week | Task | Owner |
|---|---|---|
| R−16 | Calendar slots agreed; supplier briefs sent | Category |
| R−14 | Supplier offers received, negotiated (depth, funding, volumes) | Category / Buying |
| R−12 | Final item list locked; forecast by store | Category / Demand planning |
| R−10 | Purchase orders for imported items placed | Buying / Supply chain |
| R−6 | Local POs placed; flyer artwork brief | Supply chain / Marketing |
| R−4 | Discount licence filed (KSA Ministry of Commerce e-service) | Legal / Marketing |
| R−3 | Artwork approved, shelf labels printed, POS ready | Marketing / Ops |
| R−1 | Stock in DC; store allocation shipped | Supply chain |
| R | Live; daily sell-through tracking | Category / Ops |
| R+4 | Post-evaluation (ROI file, `05-promo-roi.md`) | Category |

---

## 3. Excel template: 52-week calendar

**Sheet `Calendar`** (rows = slots, columns = weeks):

| A | B | C | D... | BC |
|---|---|---|---|---|
| Category | Vehicle | Slot # | Wk1 ... | Wk52 |
| Dairy | Flyer front | 1 | SKU code / mechanic | |

**Sheet `Promo_List`** (one row per promo line; feeds pivot tables):

| A | B | C | D | E | F | G | H | I | J | K | L |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Promo ID | Week start | Week end | Category | SKU | Mechanic | Regular price | Promo price | Depth % | Supplier funding/unit | Forecast units | Event |

Useful formulas:

- Depth: `=1-H2/G2`
- ISO week: `=ISOWEEKNUM(B2)`
- Weeks since this SKU's last promo (sorted by SKU, then date):
  `=IF(E2=E1,(B2-C1)/7,"first")`
- Gap rule breach: `=IF(AND(ISNUMBER(M2),M2<6),"TOO SOON","OK")` (M = weeks since last promo)
- Weeks on promo per SKU per year: `=COUNTIFS(E:E,E2,B:B,">="&DATE(2026,1,1),B:B,"<"&DATE(2027,1,1))`
- Category promo intensity forecast: `=SUMIFS(ForecastSales,Category,"Dairy",OnPromo,1)/SUMIFS(ForecastSales,Category,"Dairy")`

Conditional formatting: colour cells by mechanic (TPR blue, multi-buy green, BOGO orange), red border for "TOO SOON".

---

## 4. Python: calendar conflict checker

```python
import pandas as pd

def check_calendar(promos, min_gap_weeks=6, max_weeks_per_year=12):
    """promos columns: sku, category, start (date), end (date), mechanic."""
    p = promos.copy()
    p["start"], p["end"] = pd.to_datetime(p["start"]), pd.to_datetime(p["end"])
    p = p.sort_values(["sku", "start"])
    p["prev_end"] = p.groupby("sku")["end"].shift()
    p["gap_weeks"] = (p["start"] - p["prev_end"]).dt.days / 7
    p["overlap"] = p["gap_weeks"] < 0
    p["too_soon"] = (p["gap_weeks"] >= 0) & (p["gap_weeks"] < min_gap_weeks)
    p["weeks"] = ((p["end"] - p["start"]).dt.days + 1) / 7
    per_year = p.groupby([p["start"].dt.year, "sku"])["weeks"].sum().rename("promo_weeks").reset_index()
    per_year["over_limit"] = per_year["promo_weeks"] > max_weeks_per_year
    return p[p.overlap | p.too_soon], per_year[per_year.over_limit]

promos = pd.DataFrame({
    "sku": ["Juice 1.4L", "Juice 1.4L", "Juice 1.4L", "Dates 1kg"],
    "category": ["Beverages", "Beverages", "Beverages", "Dates"],
    "start": ["2026-02-05", "2026-02-26", "2026-05-07", "2026-02-12"],
    "end":   ["2026-02-11", "2026-03-04", "2026-05-13", "2026-03-18"],
    "mechanic": ["TPR 20%", "2 for 15", "TPR 15%", "TPR 10%"],
})
conflicts, over = check_calendar(promos)
print(conflicts[["sku", "start", "gap_weeks", "overlap", "too_soon"]])
```

### SQL: historical promo intensity by category (Dunnhumby)

```sql
-- A line is "on promo" if it had a retail discount or the product was in the mailer that week.
SELECT p.COMMODITY_DESC, t.WEEK_NO,
       SUM(CASE WHEN t.RETAIL_DISC < 0 THEN t.SALES_VALUE ELSE 0 END) / SUM(t.SALES_VALUE) AS promo_sales_share
FROM transaction_data t
JOIN product p ON p.PRODUCT_ID = t.PRODUCT_ID
GROUP BY p.COMMODITY_DESC, t.WEEK_NO
ORDER BY p.COMMODITY_DESC, t.WEEK_NO;
```

Note: in the Complete Journey data, `RETAIL_DISC` includes loyalty-card discounts, so the share is an upper bound for "promo" intensity.

---

## 5. Examples by retail type

| Type | Calendar rhythm | Specific rule |
|---|---|---|
| Grocery hyper | Weekly flyer (Wed/Thu start, before the weekend) | Max 2 KVI slots per supplier per flyer |
| Pharmacy | Monthly themes (immunity, sun care, baby month) + vendor months | Avoid discounting prescription-adjacent items; comply with SFDA advertising rules |
| Electronics | Event peaks (White Friday, back to school, Ramadan) + launch windows | Align with model launches; clear old models 4-6 weeks before |
| Fashion | Season launch → mid-season sale → end-of-season clearance | Markdown cadence pre-set: e.g. −30% at week 8, −50% at week 12 |
| DIY | Spring/autumn projects, summer cooling, winter heating | Promote project bundles, not single SKUs |

## 6. Common mistakes

- Planning the calendar by supplier funding alone; the category role gets ignored.
- Promoting competing SKUs in the same week (two juice brands at −25%): pure cannibalization.
- Forgetting the supply chain lead time: the promo goes live with empty shelves.
- Ramadan dates shift ~11 days earlier each Gregorian year. Copying last year's calendar by week number puts the promotions in the wrong weeks.
- No post-evaluation slot in the calendar. The same failing promo is repeated.

## 7. Claude-ready prompt

```
Role: promo planning manager for a Saudi hypermarket.
Input: (a) last year promo list [sku, category, start, end, mechanic,
depth, units, baseline_units, funding]; (b) next year event dates;
(c) category roles.
Tasks:
1. Check last year: weeks on promo per SKU, gaps < 6 weeks, overlaps of
   substitutes in the same week, promo sales share by category.
2. Propose next year's slot allocation per category per 4-week cycle
   using 50% sales share + 50% role weight.
3. Map event peaks (Ramadan, Eids, back to school, National Day, White
   Friday) and list the top 10 SKUs per event from last year's best
   incremental units.
4. List lead-time milestones backward from each event.
Output: tables + a 10-line summary. Flag assumptions.
```

## 8. Practice questions

1. Ramadan started on a Wednesday in week 10 last year. Where will it fall next year? → About 11 days earlier, so around week 8-9. Rebuild by Hijri date, not by week number.
2. A routine SKU was on promo 22 of 52 weeks. Issue? → 42% of weeks; the promo price has become the reference price. Cut to ≤ 12 weeks and set an EDLP price if needed.
3. You have 40 flyer slots. Dairy has 12% sales share and is Destination (weight 3); total role weight across 10 categories is 20. Slots? → 40 × (0.5×0.12 + 0.5×3/20) = 40 × 0.135 = 5.4 ≈ 5 slots.
