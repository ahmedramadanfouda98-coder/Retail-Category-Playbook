# Loyalty Data for Category Decisions | بيانات برامج الولاء

> **ملخص بالعربي:** بيانات الولاء تربط كل فاتورة بعميل، فتعرف من يشتري وليس فقط ماذا بيع. أهم معادلة: مبيعات الفئة = عدد المشترين × عدد مرات الشراء × الإنفاق في كل مرة. تحليل التغير بهذه الطريقة يوضح إن كانت المشكلة في جذب عملاء جدد أو في تكرار الشراء أو في حجم السلة. ومن البيانات نفسها نحسب الاحتفاظ بالعملاء، العملاء الجدد والمفقودين، التحول بين العلامات، ونصيب الفئة من محفظة العميل. شارك الموردين بنتائج مجمعة فقط وليس بيانات عملاء.

## 1. Data model

| Table | Grain | Key fields |
|---|---|---|
| customers | customer | customer_id, join_date, city, lifestage (if collected), consent flags |
| transactions / baskets | line | basket_id, customer_id, store_id, datetime, sku, units, sales_incl_vat, discount, coupon_id |
| products | SKU | sku, category, sub_category, brand, brand_type (NB/PL), size, price tier |
| campaigns | customer × campaign | customer_id, campaign_id, group (test/holdout), sent_date, redeemed |

Coverage matters: if loyalty sales are 55% of total sales, KPIs describe identified shoppers only. Report "loyalty share of sales" next to every KPI and check that loyalty and non-loyalty trends move together.

## 2. Core KPIs

| KPI | Formula | Reading |
|---|---|---|
| Penetration | Category buyers ÷ active customers in period | Reach |
| Frequency | Category trips ÷ category buyers | Habit |
| Spend per trip | Category sales ÷ category trips | Basket depth, price, trade-up |
| Spend per buyer | Category sales ÷ buyers | = frequency × spend per trip |
| Retention | Buyers in P1 who also bought in P2 ÷ buyers in P1 | Loyalty |
| New / lapsed buyers | In P2 not P1 / in P1 not P2 | Acquisition vs churn |
| Brand share of category buyer spend | Brand spend ÷ category spend among category buyers | Brand strength |
| Share of wallet (proxy) | Customer's category spend ÷ customer's total spend with us | Opportunity per customer |
| PL share | PL sales ÷ category sales | PL penetration ([`../08-pricing/06-private-label-pricing-and-strategy.md`](../08-pricing/06-private-label-pricing-and-strategy.md)) |

Category sales = buyers × frequency × spend per trip. Use log contributions to split a change (same method as [`../07-data-analysis-and-kpis/kpi-tree.md`](../07-data-analysis-and-kpis/kpi-tree.md)).

## 3. Worked example: Dairy, synthetic loyalty baskets 2025 → 2026

| KPI | 2025 | 2026 | Change |
|---|---|---|---|
| Buyers | 2,408 | 2,413 | +0.2% |
| Penetration | 94.0% | 94.7% | +0.7 pts |
| Frequency (trips per buyer) | 3.95 | 3.92 | −0.8% |
| Spend per trip (net SAR) | 60.66 | 59.81 | −1.4% |
| Sales net | 576,613 | 565,084 | **−11,529** |

**Decomposition of −11,529 SAR** (log method):
- Buyers +1,184
- Frequency −4,678
- Spend per trip −8,035

Retention: 2,110 of 2,408 buyers came back (87.6%); 303 new and 298 lapsed.

**Reading:**
- Reach is stable. The loss comes from shallower trips and slightly fewer trips.
- Next questions: is spend per trip down because of price (deflation, more promos), mix (smaller packs, PL) or fewer items per trip? Split spend per trip into units per trip × average price per unit.
- Penetration is high only because the synthetic baskets contain just three categories. In real data, dairy penetration among all grocery customers would be lower and more informative.

```python
from marketing_tools import load, loyalty_kpis, decompose_sales, retention, switching_matrix
b = load("../07-data-analysis-and-kpis/data")       # synthetic
k = loyalty_kpis(b, category="Dairy")
decompose_sales(k, 2025, 2026)
retention(b, 2025, 2026, category="Dairy")
switching_matrix(b, "Dairy", 2025, 2026)            # main brand per customer, period A vs B
```

## 4. SQL on the synthetic baskets (SQLite)

KPIs by category and year:

```sql
WITH b AS (
  SELECT bk.*, p.category, p.brand, p.brand_type,
         bk.sales_incl_vat / 1.15 AS sales_net,
         CAST(strftime('%Y', bk.date) AS INT) AS yr
  FROM baskets bk JOIN products p USING (sku)),
active AS (SELECT yr, COUNT(DISTINCT customer_id) AS active_customers FROM b GROUP BY yr)
SELECT b.yr, b.category,
       COUNT(DISTINCT b.customer_id)                                   AS buyers,
       ROUND(1.0 * COUNT(DISTINCT b.customer_id) / a.active_customers, 3) AS penetration,
       ROUND(1.0 * COUNT(DISTINCT b.basket_id) / COUNT(DISTINCT b.customer_id), 2) AS frequency,
       ROUND(SUM(b.sales_net) / COUNT(DISTINCT b.basket_id), 2)        AS spend_per_trip,
       ROUND(SUM(CASE WHEN b.brand_type = 'PL' THEN b.sales_net END) / SUM(b.sales_net), 3) AS pl_share
FROM b JOIN active a USING (yr)
GROUP BY b.yr, b.category
ORDER BY b.category, b.yr;
```

Result (excerpt): Dairy 2025 penetration 0.940, frequency 3.95, spend per trip 60.66, PL share 21.5%; 2026: 0.947, 3.92, 59.81, 21.8%.

Retention:

```sql
WITH y AS (
  SELECT DISTINCT b.customer_id, CAST(strftime('%Y', b.date) AS INT) AS yr
  FROM baskets b JOIN products p USING (sku)
  WHERE p.category = 'Dairy')
SELECT SUM(a.yr = 2025 AND c.customer_id IS NOT NULL)          AS retained,
       SUM(a.yr = 2025)                                        AS buyers_2025,
       ROUND(1.0 * SUM(a.yr = 2025 AND c.customer_id IS NOT NULL) / SUM(a.yr = 2025), 3) AS retention_rate
FROM y a LEFT JOIN y c ON c.customer_id = a.customer_id AND c.yr = 2026;
```

Result: 2,110 retained of 2,408, i.e. 0.876.

## 5. Switching analysis

For each customer, find the main brand (highest spend) in period A and period B, then cross-tabulate.
- **Diagonal** = loyal.
- **Off-diagonal** = switching.
- **"(not buying)" row** = new to category.
- **"(lapsed)" column** = left the category.

How to read a switching table:
- Net gain of brand X from brand Y = (Y → X) − (X → Y).
- If PL wins mainly from mid-tier brands, those brands are the price-sensitive core. If PL wins from the premium brand, check the premium price gap.
- Lapsed customers with a high share of wallet in other categories are leaking this category to competitors: a range or price issue.

In the synthetic data, brand choice is random, so loyalty on the diagonal is low. In real data, diagonals are typically much stronger in categories like baby milk or coffee and weaker in commodity categories.

Excel: a pivot table with Rows = main brand A, Columns = main brand B, Values = count of customer_id. Main brand per customer: `MAXIFS` on spend per customer × brand, then `XLOOKUP` the brand.

## 6. Insights to sell (and share) with suppliers

Package aggregated insights for suppliers: penetration, frequency, switching, new-to-brand, campaign results. This is a paid "data and insights" service or a JBP give ([`05-joint-business-plans.md`](05-joint-business-plans.md)).
- **Share:** aggregated KPIs about their brand vs category totals; anonymized segment-level insights.
- **Never share:** customer-level data, other suppliers' brand performance by name.

## 7. Across formats

- **Grocery:** high frequency gives rich data. Use weekly KPIs and Ramadan vs non-Ramadan comparisons on Hijri-aligned periods.
- **Pharmacy:** health data is sensitive; restrict category-level use (e.g. chronic conditions) to what consent allows. Refill-cycle analysis (days between purchases vs pack days) is a strong retention tool.
- **Electronics:** low frequency, so use longer windows (12-24 months), cross-sell (TV → soundbar → warranty), and replacement cycles.
- **Fashion:** size and style preferences, season-to-season retention, full-price vs markdown shoppers.
- **DIY:** project baskets and trade (professional) vs DIY customers. Identify trade customers by basket size and frequency.

## 8. Common mistakes

1. Treating loyalty KPIs as total-store truth without checking coverage.
2. Comparing Ramadan periods on Gregorian dates.
3. Reporting spend per buyer without splitting into frequency and spend per trip.
4. Confusing "customers who redeemed" with "customers influenced" ([`04-retail-media.md`](04-retail-media.md)).
5. Sharing customer-level data with suppliers.

## 9. Claude prompt

Skill: [`skills/loyalty-insights/SKILL.md`](skills/loyalty-insights/SKILL.md).

```
I uploaded loyalty transactions [basket_id, customer_id, date, sku, units,
sales_incl_vat] and products [sku, category, brand, brand_type]. For category
[x], compute for two periods [define, Hijri-aligned if Ramadan is involved]:
buyers, penetration, frequency, spend per trip, spend per buyer, PL share,
retention, new and lapsed buyers, and a main-brand switching matrix. Decompose
the sales change into buyers, frequency, spend per trip (log method). Give 5
insights and 3 actions. Prices include 15% VAT.
```

## Open data case

Dunnhumby "The Complete Journey" (https://www.dunnhumby.com/source-files/) has 2,500 households, two years, demographics and campaigns. Steps:
1. Pick a commodity (e.g. "SOFT DRINKS").
2. Split the two years and compute the KPIs.
3. Decompose the sales change.
4. Build a switching matrix between the top 5 manufacturers plus private label.
5. Compare retention by demographic group (income, household size).
