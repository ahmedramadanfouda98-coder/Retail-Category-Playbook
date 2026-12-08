# Competitor Price Monitoring | مراقبة أسعار المنافسين

> **ملخص بالعربي:** مراقبة الأسعار ليست جمع أسعار عشوائية، بل نظام: سلة ثابتة من المنتجات (KVIs + عينة من باقي الفئة)، منافسين محددين، تكرار ثابت (أسبوعي للمنتجات الحساسة)، مطابقة دقيقة للمنتج والحجم، ثم مؤشر سعر موزون بالمبيعات وقواعد واضحة للرد. الملف يشرح تصميم السلة، حساب مؤشر السعر الموزون، قواعد الرد، ومعادلات Excel وSQL وPython، مع أمثلة من السوق السعودي (هايبر، صيدليات، إلكترونيات أونلاين).

---

## 1. Concept note

A price-monitoring system answers three questions every week:

1. **Where do we stand?** Weighted price index vs each competitor, by category and item group.
2. **What changed?** Competitor moves above a threshold (e.g. ±5% on a KVI).
3. **What do we do?** A rule says match, partly match, or hold.

### Design checklist

| Element | Recommendation |
|---|---|
| Basket | All core KVIs + secondary KVIs + a random 10% sample of background items, refreshed quarterly |
| Competitors | 2-4 per format: the nearest hypermarket, the main discounter, the leading online grocer/quick-commerce app. Pharmacy: 2 chains + 1 online. Electronics: 2 stores + 2 marketplaces |
| Matching | Exact match (same EAN/barcode) first; then "like-for-like" (same brand, size within ±10%, adjusted per unit); then PL vs PL by tier |
| Frequency | KVIs weekly (daily online in electronics); background monthly |
| Price captured | Regular shelf price AND promo price separately, with promo mechanic |
| Source | Store visits, competitor apps and websites (respect their terms of use), flyers, third-party data providers |

### Price index types

- **Simple index** per SKU: `our / competitor × 100`.
- **Unweighted basket index**: average of SKU indices. Every SKU counts the same; good for perception (shoppers don't weight by sales).
- **Sales-weighted index**: `Σ(our price × our units) / Σ(comp price × our units) × 100`. Good for financial impact.
- **Shelf vs net index**: shelf = regular price only; net = price the shopper actually pays this week (promo included).

---

## 2. Worked example (synthetic): KSA hypermarket vs Competitor X, 5-item KVI basket

| SKU | Our price | Comp price | Our weekly units | SKU index | Our × units | Comp × units |
|---|---|---|---|---|---|---|
| Milk 2 L | 10.50 | 10.50 | 9,000 | 100.0 | 94,500 | 94,500 |
| Rice 5 kg | 38.00 | 36.95 | 3,700 | 102.8 | 140,600 | 136,715 |
| Sugar 2 kg | 9.95 | 9.50 | 4,200 | 104.7 | 41,790 | 39,900 |
| Oil 1.5 L | 21.95 | 22.95 | 2,100 | 95.6 | 46,095 | 48,195 |
| Water 40 × 330 ml | 16.50 | 15.95 | 3,600 | 103.4 | 59,400 | 57,420 |
| **Total** | | | | | **382,385** | **376,730** |

- Unweighted index = average(100.0, 102.8, 104.7, 95.6, 103.4) = **101.3**
- Weighted index = 382,385 / 376,730 × 100 = **101.5**
- Cost to match all items above 100 at current units: rice (1.05 × 3,700) + sugar (0.45 × 4,200) + water (0.55 × 3,600) = 3,885 + 1,890 + 1,980 = **7,755 SAR/week** of shelf revenue (÷1.15 = 6,743 SAR of margin).

**Response rules (example):**

| Item group | Competitor move | Our action |
|---|---|---|
| Core KVI | Competitor below us by > 2% for ≥ 2 checks | Match within 1 week |
| Core KVI | Competitor promo (temporary) | Do not match regular price; consider counter-promo in next flyer if item is a traffic driver |
| Secondary KVI | Gap > 4% | Partial match to index 102 |
| Background | Gap > 8% | Review at monthly price meeting |
| Any | Competitor raises price | Hold for 2 checks, then follow up to target index |

Here: sugar (104.7) and water (103.4) breach the core rule → match. Rice (102.8) → match if gap persists next week. Oil (95.6) → we are cheaper than needed; raise to 22.50 (index 98) only if oil is not our chosen "price hero".

### Saudi/GCC specifics

- **Ramadan**: competitors run deep KVI promotions 2-3 weeks before Ramadan starts. Increase check frequency to twice weekly and add Ramadan items (dates, oats, cream, juice concentrates, vermicelli).
- **White Friday / 11.11 / Black Friday** (electronics, fashion): online prices change several times a day. Capture daily, including bundle offers and bank-card discounts.
- **Salary week** (around the 27th of the Gregorian month for many government and private-sector payrolls in KSA): flyers peak; do not mistake promo noise for a regular price change.

---

## 3. Excel template

Sheet `Checks` (one row per SKU per competitor per check date):

| A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|
| Date | SKU | Group | Competitor | Our price | Comp regular | Comp promo | Our units 4w | Match type |

Sheet `Index` formulas:

- SKU index (shelf): `=E2/F2*100`
- SKU index (net, uses promo if present): `=E2/IF(G2>0,G2,F2)*100`
- Weighted index for a competitor and group:
  ```
  =SUMPRODUCT((D$2:D$5000="Comp X")*(C$2:C$5000="Core KVI")*E$2:E$5000*H$2:H$5000)
   /SUMPRODUCT((D$2:D$5000="Comp X")*(C$2:C$5000="Core KVI")*F$2:F$5000*H$2:H$5000)*100
  ```
- Breach flag: `=IF(AND(C2="Core KVI",E2/F2>1.02),"MATCH",IF(AND(C2="Secondary KVI",E2/F2>1.04),"PARTIAL","-"))`
- Cost to match: `=IF(E2>F2,(E2-F2)*H2/4,0)` (weekly)

Chart: line of weighted index by week, one line per competitor, a horizontal reference line at the target (e.g. 100).

---

## 4. SQL: weekly weighted index

```sql
-- price_checks(check_date, sku, competitor, comp_regular, comp_promo)
-- our_prices(price_date, sku, our_price), sales(week_start, sku, units), sku_groups(sku, item_group)
WITH latest AS (
  SELECT pc.*, DATE_TRUNC('week', pc.check_date) AS wk,
         ROW_NUMBER() OVER (PARTITION BY pc.sku, pc.competitor, DATE_TRUNC('week', pc.check_date)
                            ORDER BY pc.check_date DESC) AS rn
  FROM price_checks pc
)
SELECT l.wk, l.competitor, g.item_group,
       100.0 * SUM(op.our_price * s.units) / SUM(l.comp_regular * s.units) AS weighted_index_shelf,
       100.0 * SUM(op.our_price * s.units)
             / SUM(COALESCE(l.comp_promo, l.comp_regular) * s.units)      AS weighted_index_net,
       COUNT(*) AS skus_matched
FROM latest l
JOIN our_prices op ON op.sku = l.sku AND op.price_date = l.check_date
JOIN sales s       ON s.sku = l.sku AND s.week_start = l.wk
JOIN sku_groups g  ON g.sku = l.sku
WHERE l.rn = 1
GROUP BY l.wk, l.competitor, g.item_group
ORDER BY l.wk, l.competitor, g.item_group;
```

## 5. Python: index + rule engine

```python
import pandas as pd

RULES = {"Core KVI": 1.02, "Secondary KVI": 1.04, "Background": 1.08}

def price_index_report(df):
    """df columns: sku, group, our_price, comp_price, units."""
    d = df.copy()
    d["index"] = d.our_price / d.comp_price * 100
    d["limit"] = d.group.map(RULES) * 100
    d["action"] = (d["index"] > d["limit"]).map({True: "MATCH/REVIEW", False: "-"})
    d["weekly_cost_to_match"] = ((d.our_price - d.comp_price).clip(lower=0) * d.units) / 1.15
    summary = {
        "unweighted_index": round(d["index"].mean(), 1),
        "weighted_index": round((d.our_price * d.units).sum() / (d.comp_price * d.units).sum() * 100, 1),
        "cost_to_match_breaches": round(d.loc[d.action != "-", "weekly_cost_to_match"].sum(), 0),
    }
    return d.round(2), summary

basket = pd.DataFrame({
    "sku": ["Milk 2L", "Rice 5kg", "Sugar 2kg", "Oil 1.5L", "Water 40pk"],
    "group": ["Core KVI"] * 5,
    "our_price": [10.50, 38.00, 9.95, 21.95, 16.50],
    "comp_price": [10.50, 36.95, 9.50, 22.95, 15.95],
    "units": [9000, 3700, 4200, 2100, 3600],
})
detail, summary = price_index_report(basket)
print(detail[["sku", "index", "action"]]); print(summary)
```

---

## 6. Open-data practice

There is no large open competitor-price panel for GCC retail. Practice options:

1. **Online Retail II (UCI)**: treat the same `StockCode` sold in different countries/months as "competitor" prices; compute per-SKU price dispersion and an index vs the median price.
2. **Build your own small panel**: pick 30 KVIs and record public shelf prices from 2-3 retailer websites for 8 weeks (manually, respecting their terms of use). Run the Excel template on it.
3. Saudi General Authority for Statistics (GASTAT) publishes average retail prices for selected goods. Use it as a market reference: https://www.stats.gov.sa/en

---

## 7. Common mistakes

- Comparing different pack sizes without per-unit adjustment.
- Mixing promo and regular prices in one index. Keep both and label them.
- Matching every competitor move. You hand your pricing to your competitor's worst decision.
- A huge basket checked badly. 150 accurate KVIs beat 2,000 sloppy checks.
- No owner. Each breach needs a named owner and a deadline.

## 8. Claude-ready prompt

```
Role: pricing analyst. Input: price check file [date, sku, item_group,
competitor, our_price, comp_regular, comp_promo, our_units_4w].
Tasks:
1. Data quality: duplicate checks, missing competitor prices, suspicious
   gaps > 40% (likely mismatched pack). List them.
2. Per competitor and item group: unweighted and sales-weighted index,
   shelf and net.
3. Apply rules: Core KVI > 102 -> MATCH; Secondary > 104 -> PARTIAL to
   102; Background > 108 -> REVIEW. Weekly margin cost of each action
   (price gap x units/4 / 1.15).
4. Week-on-week: list competitor moves > 5% on KVIs.
Output: summary table, action list sorted by cost, 3 bullet insights.
```

## 9. Practice questions

1. Why can unweighted and weighted indices disagree? → Weighted reflects money; unweighted reflects how a shopper scanning shelves feels. A store can be 99 weighted (cheap on big sellers) and 104 unweighted (expensive on many small items) and still feel expensive.
2. Competitor drops rice 20% for one week in its flyer. Match? → Not the regular price. Decide on a counter-promo only if rice is a traffic KVI and your next flyer slot allows.
3. Electronics: marketplace price for a phone is 3% below yours, but includes a bank-card discount. How to record? → Capture regular price, net price after the discount, and the condition. Compare like with like.
