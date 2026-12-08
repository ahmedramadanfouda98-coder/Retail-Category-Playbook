# Private Label Pricing & Strategy | تسعير واستراتيجية العلامة الخاصة

> **ملخص بالعربي:** العلامة الخاصة (منتجات تحمل اسم المتجر) تعطي هامشًا أعلى بالنسبة والقيمة غالبًا، وتبني ولاء للمتجر، وتقوي موقفك في التفاوض مع الموردين. تُبنى على ثلاث درجات: اقتصادي (أرخص من الماركة بـ 30–45%)، قياسي (أرخص بـ 15–30%)، ممتاز (قريب من سعر الماركة أو أعلى بجودة مميزة). الملف يشرح كيف تختار الفئات المناسبة، كيف تحدد فجوة السعر، كيف تحسب ربح التحول من الماركة إلى العلامة الخاصة، مع مثال سعودي ومعادلات وكود.

---

## 1. Concept note

**Private label (PL)** = products sold under the retailer's own brand, made by a contract manufacturer.

Why retailers invest:

1. **Margin**: PL margin % is typically 10-20 points higher than the national brand (NB) it replaces, because there is no brand marketing in the cost.
2. **Price image**: a cheap, good PL entry price in each KVI category signals value.
3. **Differentiation and loyalty**: shoppers can only buy it from you.
4. **Negotiation leverage**: credible PL alternatives improve NB terms.

### Three-tier PL architecture

| Tier | Gap vs leading NB (same size) | Quality target | Packaging | Example categories |
|---|---|---|---|---|
| Economy / value | 30-45% cheaper | Meets standard, basic | Simple, low cost | Rice, sugar, tissue, garbage bags, water |
| Standard / core | 15-30% cheaper | Equal to NB mainstream (blind-test parity) | Brand-like quality | Pasta, canned goods, cleaning, diapers, OTC basics |
| Premium | 0-15% cheaper or above NB | Better than mainstream, distinctive | Premium cues, story | Olive oil, coffee, chocolate, ready meals, skincare |

### Which categories suit PL? Score them (1-5 each)

| Factor | 5 = good fit |
|---|---|
| Low brand loyalty | Shoppers switch easily |
| Low technical complexity | Easy to match quality (paper, cleaning, staples) |
| Large category size | Enough volume for a manufacturer run (MOQ) |
| NB price premium high | Room for a gap and margin |
| Capable local/regional manufacturers | Stable supply, short lead times |
| Low regulatory risk | Food safety / SFDA registration manageable |

A score ≥ 22/30 is a strong candidate. Baby formula (high loyalty, regulatory complexity) usually scores low; tissue, foil, water, rice, cleaning score high.

---

## 2. Worked example (synthetic): PL dishwashing liquid, KSA supermarket

| | NB leader 1 L | PL standard 1 L |
|---|---|---|
| Shelf price | 12.95 | 8.95 (-31%) |
| Net price (÷1.15) | 11.26 | 7.78 |
| Unit cost | 8.70 | 4.40 |
| Unit margin | 2.56 | 3.38 |
| Margin % | 22.7% | 43.4% |

**Switching economics.** Every unit that moves from NB to PL earns `3.38 − 2.56 = +0.82 SAR` more margin, even though sales value falls by 3.48 SAR net per unit.

Category: 10,000 units/week, PL share 15% today. Plan: PL share 30%.

| | Today (15% PL) | Plan (30% PL) |
|---|---|---|
| NB units | 8,500 | 7,000 |
| PL units | 1,500 | 3,000 |
| Net sales | 95,717 + 11,674 = 107,391 | 78,826 + 23,348 = 102,174 |
| Gross profit | 21,767 + 5,074 = 26,841 | 17,926 + 10,148 = 28,074 |
| Margin % | 25.0% | 27.5% |

Sales fall 4.9% while gross profit rises 4.6%. Report both to management. A category manager judged on sales alone will resist PL growth. Fix the scorecard so the team is judged on GP and share.

### PL price rules

1. **Anchor to the NB leader**, not to cost. Set PL at a fixed gap: e.g. "standard PL = NB leader − 25% ± 3 points".
2. **Re-index after every NB price change** (weekly check, from [`05-competitor-price-monitoring.md`](05-competitor-price-monitoring.md)).
3. **Protect the gap during NB promotions**: if NB is on a 25% deal, the PL gap vanishes for that week. Accept it for short promos; if NB is on deal more than ~30% of weeks, its real price is the promo price; re-gap PL against it.
4. **Match PL vs competitor PL** at the same tier: a shopper comparing Store A value rice with Store B value rice is checking your price image.
5. **Ladder inside PL**: economy and standard must not be closer than ~20%.

---

## 3. Examples by retail type

| Type | PL opportunity | Price position | Watch out |
|---|---|---|---|
| Grocery | Staples, frozen veg, tissue, cleaning | Value and standard tiers | Food safety audits, halal certification, Arabic labelling (SFDA) |
| Pharmacy | Vitamins, first aid, cotton, baby wipes, skin basics | 20-35% below NB | Registration with SFDA; pharmacist recommendation drives choice |
| Electronics | Cables, chargers, cases, small appliances | 30-50% below branded accessories | Safety certification (SASO / SABER in KSA), warranty handling |
| Fashion | Most of the range is own brand already | Price point architecture by line | Sell-through and markdown, not gap to NB |
| DIY | Paint brushes, tools, fasteners, storage | Good/better/best within PL | Product liability, consistent sizing |

---

## 4. Excel template: PL gap and switching model

Sheet `PL_Gap`:

| A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|
| Category | NB SKU | NB price | PL SKU | PL price | Gap % | Target gap | Flag |

- Gap: `=1-E2/C2`
- Flag: `=IF(ABS(F2-G2)>0.03,IF(F2<G2,"GAP TOO SMALL","GAP TOO WIDE"),"OK")`

Sheet `Switch_Model` (inputs in B2:B8):

| | A | B |
|---|---|---|
| 2 | Category units/week | 10000 |
| 3 | NB net price | `=12.95/1.15` |
| 4 | NB cost | 8.70 |
| 5 | PL net price | `=8.95/1.15` |
| 6 | PL cost | 4.40 |
| 7 | PL share now | 15% |
| 8 | PL share plan | 30% |
| 10 | GP now | `=B2*(1-B7)*(B3-B4)+B2*B7*(B5-B6)` |
| 11 | GP plan | `=B2*(1-B8)*(B3-B4)+B2*B8*(B5-B6)` |
| 12 | GP change % | `=B11/B10-1` |
| 13 | Sales change % | `=(B2*(1-B8)*B3+B2*B8*B5)/(B2*(1-B7)*B3+B2*B7*B5)-1` |

Use a data table (What-If Analysis → Data Table) with PL share 10-50% in rows to show the GP curve.

---

## 5. Python: PL share scenario and SQL for Dunnhumby

```python
import numpy as np
import pandas as pd

def pl_scenarios(units, nb_shelf, nb_cost, pl_shelf, pl_cost, shares, vat=0.15):
    nb_net, pl_net = nb_shelf / (1 + vat), pl_shelf / (1 + vat)
    rows = []
    for s in shares:
        sales = units * ((1 - s) * nb_net + s * pl_net)
        gp = units * ((1 - s) * (nb_net - nb_cost) + s * (pl_net - pl_cost))
        rows.append({"pl_share": s, "net_sales": round(sales), "gross_profit": round(gp),
                     "margin_pct": round(gp / sales * 100, 1)})
    return pd.DataFrame(rows)

print(pl_scenarios(10_000, 12.95, 8.70, 8.95, 4.40, np.arange(0.10, 0.51, 0.05).round(2)))
```

```sql
-- Dunnhumby: private label share by commodity (product.BRAND = 'Private' or 'National')
SELECT p.DEPARTMENT, p.COMMODITY_DESC,
       SUM(CASE WHEN p.BRAND = 'Private' THEN t.SALES_VALUE ELSE 0 END) / SUM(t.SALES_VALUE) AS pl_value_share,
       SUM(CASE WHEN p.BRAND = 'Private' THEN t.QUANTITY    ELSE 0 END) * 1.0 / SUM(t.QUANTITY) AS pl_unit_share,
       SUM(t.SALES_VALUE) AS commodity_sales
FROM transaction_data t
JOIN product p ON p.PRODUCT_ID = t.PRODUCT_ID
WHERE t.QUANTITY > 0
GROUP BY p.DEPARTMENT, p.COMMODITY_DESC
HAVING SUM(t.SALES_VALUE) > 10000
ORDER BY pl_value_share DESC;
```

## 6. Open-data case study: where is PL strong? (Dunnhumby)

1. Run the SQL above.
2. Unit share > value share means PL is priced below NB (expected). Compute implied gap: `1 − (value share / (1 − value share)) / (unit share / (1 − unit share))` (approximation of PL avg price ÷ NB avg price).
3. Plot commodity sales (x, log scale) vs PL value share (y). Large commodities with low PL share are expansion candidates.
4. Using `hh_demographic`, compare PL share by `INCOME_DESC`. Expect higher PL share in lower-income bands; a flat profile suggests PL is accepted on quality, not only price.
5. Write 3 recommendations: which commodities to add a PL tier, which to re-gap, which to leave to brands.

## 7. Common mistakes

- Pricing PL at cost + target margin: the gap to NB ends up random.
- Launching PL with poor quality to hit a price. One bad experience kills the whole PL brand across categories.
- Copying NB packaging too closely: legal and reputational risk.
- Judging the category team on sales only: PL growth looks like decline.
- Putting PL on the bottom shelf only. Place standard PL next to the NB leader at eye level so the comparison is easy.

## 8. Claude-ready prompt

```
Role: private label manager. Input: SKU table [category, sku, brand_type
(PL/NB), tier, shelf_price, unit_cost_ex_vat, weekly_units].
Tasks:
1. Per category: PL unit and value share, PL vs NB-leader gap at the same
   size, margin % PL vs NB.
2. Flag gaps outside target bands (economy 30-45%, standard 15-30%,
   premium 0-15%).
3. Model GP and sales if PL share rises by +5 and +10 points (switch
   from NB pro rata), VAT 15%.
4. Rank categories for PL expansion using size, NB premium and current PL
   share.
Output: category table, scenario table, top 5 recommendations.
```

## 9. Practice questions

1. NB 20 SAR, PL 15 SAR. What tier does this gap fit? → 25% gap: standard PL.
2. PL margin 40%, NB margin 25%. Net prices 7 and 10 SAR. Margin gain per switched unit? → PL 2.80 vs NB 2.50 = +0.30 SAR, even though sales drop 3 SAR.
3. NB is on promo 40% of weeks at -20%. What should you do with PL pricing? → The NB effective price is lower; re-gap PL against the blended NB price or accept a smaller gap. Also negotiate NB promo frequency.

## Sources (links only)

- PLMA (Private Label Manufacturers Association) market data: https://www.plmainternational.com/industry-news/private-label-today
- SFDA (Saudi Food & Drug Authority): https://www.sfda.gov.sa/en
- SASO / SABER product conformity: https://www.saso.gov.sa/en
