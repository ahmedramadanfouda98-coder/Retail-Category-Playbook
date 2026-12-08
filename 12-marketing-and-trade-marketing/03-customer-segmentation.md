# Customer Segmentation | تقسيم العملاء

> **ملخص بالعربي:** التقسيم يحوّل آلاف العملاء إلى مجموعات قليلة نتعامل مع كل منها بطريقة مختلفة. أنواع التقسيم: (1) RFM حسب حداثة الشراء وتكراره وقيمته، (2) حسب السلوك داخل الفئات (مزيج الفئات، حصة العلامة الخاصة)، (3) حسب مرحلة الحياة (أسرة بأطفال رضع، طلاب)، (4) حسب الحساسية للسعر، (5) حسب مهمة التسوق. التقسيم الجيد: مجموعات مختلفة فعلًا، حجمها يستحق، ولكل منها إجراء واضح. المثال على بيانات وهمية أعطى 4 مجموعات أكبرها "المشترون الكثيفون" وهم 39% من العملاء و70% من الإنفاق.

## 1. Types of segmentation

| Type | Based on | Best for | Where |
|---|---|---|---|
| RFM | Recency, frequency, monetary | CRM targeting, churn prevention | [`../07-data-analysis-and-kpis/analysis/rfm-segmentation.md`](../07-data-analysis-and-kpis/analysis/rfm-segmentation.md) |
| Behavioural (category mix) | Spend shares by category, PL share, trips | Range, space, personalized offers | This file |
| Lifestage | Baby, young family, seniors (from purchases or declared data) | Lifestage programs (baby club) | This file |
| Price sensitivity | Share bought on promo, PL share, lowest-price-tier share | Price/promo strategy, coupon depth | This file |
| Mission | Basket size and composition per trip | Store format, layout, online slots | [`01-shopper-marketing.md`](01-shopper-marketing.md) |
| Geo / store cluster | Store-level features | Localized range | [`../07-data-analysis-and-kpis/analysis/store-clustering.md`](../07-data-analysis-and-kpis/analysis/store-clustering.md) |

A good segment is:
- **Distinct:** behaviour differs on the variables you act on.
- **Sizeable:** worth a separate action.
- **Reachable:** you can target it through app, SMS, email or in-store.
- **Stable:** members don't jump segments every week.
- **Actionable:** each segment has a clear "so what".

## 2. Worked example: behavioural segments (synthetic baskets, 2026)

Features per customer:
- log of net spend, number of trips
- PL share
- category spend shares: baby care, beverages, dairy

All are standardized (z-scores) before k-means. Inertia for k = 2…6 is 12,251, 9,817, 8,189, 7,141 and 6,274. No sharp elbow, so we choose k = 4 for actionability.

| Segment | Customers | Avg spend | Trips | PL share | Baby / Bev / Dairy share | Share of spend | Name | Action |
|---|---|---|---|---|---|---|---|---|
| 2 | 998 (39%) | 1,193 | 8.5 | 12% | 47 / 19 / 34% | **70%** | Heavy all-category | Protect: availability on their top SKUs, early access, no blanket discounts |
| 0 | 752 (30%) | 364 | 2.6 | 12% | 67 / 11 / 22% | 16% | Baby-led light | Baby club; cross-sell dairy and beverages with bundles; refill reminders |
| 3 | 399 (16%) | 339 | 2.7 | 12% | 32 / 43 / 25% | 8% | Beverage-led light | Ramadan beverage + dates bundles; summer multipacks; app offers to add dairy |
| 1 | 399 (16%) | 262 | 2.2 | 21% | 26 / 10 / 64% | 6% | Dairy top-up, PL-leaning | Price-sensitive: PL range visibility, value packs; don't target with NB deep discounts |

The segment numbers are arbitrary labels from the algorithm. Always name segments in business language and list 2-3 example customers so marketing can sanity-check them.

```python
from marketing_tools import load, segment_customers
b = load("../07-data-analysis-and-kpis/data")   # synthetic
f, inertia = segment_customers(b, 2026, k=4)
f.groupby("segment").agg(customers=("spend", "size"), spend=("spend", "mean"),
                         trips=("trips", "mean"), pl_share=("pl_share", "mean"))
```

## 3. Price sensitivity segments (rule-based)

Rules are easier to explain than clusters. Define from the last 12 months:

| Segment | Rule (example thresholds) | Treatment |
|---|---|---|
| Deal seekers | ≥ 50% of category spend on promotion | Promo-led communication; avoid funding their routine purchases with deep NB promos |
| Value / PL | PL share ≥ 40% or ≥ 50% in lowest price tier | PL range and price-per-kg messaging |
| Mainstream | Neither | Standard |
| Premium | ≥ 40% of spend in top price tier, < 20% on promo | New premium launches, sampling, trade-up, not discounts |

SQL sketch (needs a `promo_flag` or discount field on lines; Dunnhumby has `RETAIL_DISC` and `COUPON_DISC`):

```sql
SELECT customer_id,
       SUM(CASE WHEN discount > 0 THEN sales END) * 1.0 / SUM(sales) AS promo_share,
       SUM(CASE WHEN brand_type = 'PL' THEN sales END) * 1.0 / SUM(sales) AS pl_share,
       CASE WHEN SUM(CASE WHEN discount > 0 THEN sales END) * 1.0 / SUM(sales) >= 0.5 THEN 'Deal seeker'
            WHEN SUM(CASE WHEN brand_type = 'PL' THEN sales END) * 1.0 / SUM(sales) >= 0.4 THEN 'Value / PL'
            ELSE 'Mainstream' END AS segment
FROM lines JOIN products USING (sku)
WHERE category = 'Dairy'
GROUP BY customer_id;
```

## 4. Lifestage from purchases

Infer lifestage when it isn't declared, using purchase signals:

| Lifestage | Signal (last 6 months) |
|---|---|
| Newborn family | Diapers size 1-2, infant formula stage 1 |
| Toddler family | Diapers size 4-6, toddler milk, kids' snacks |
| School-age family | Lunchbox items, back-to-school spike in stationery |
| Large household | Large packs (rice 10 kg, oil 3 L+), high spend per trip |
| Single / small household | Small packs, ready meals, high frequency, low spend per trip |

Use it for range in store clusters and for lifestage CRM (e.g. diaper size progression: offer the next size when the baby is about to grow out of the current one).

## 5. Excel approach

1. Pivot table: customers in rows, categories in columns, sum of net sales. Add columns for trips (`COUNTIFS` on unique baskets after removing duplicates) and PL sales.
2. Shares: `=C2/SUM($C2:$E2)`.
3. Rule-based segment: `=IFS(PromoShare>=0.5,"Deal seeker",PLShare>=0.4,"Value",PremiumShare>=0.4,"Premium",TRUE,"Mainstream")`.
4. Segment summary: `COUNTIFS`, `AVERAGEIFS`, `SUMIFS` per segment.

k-means isn't native in Excel; use the Python script or rules.

## 6. Across formats

- **Grocery:** behavioural and mission segments; Ramadan behaviour as its own feature (Ramadan spend index per customer).
- **Pharmacy:** need-states (chronic care, mother and baby, beauty, wellness), with privacy limits on health inference.
- **Electronics:** tech enthusiasts vs replacement buyers vs gift buyers; financing users.
- **Fashion:** full-price vs markdown shoppers; style clusters; size profiles.
- **DIY:** trade professionals vs home DIY vs one-off project buyers.

## 7. Common mistakes

1. Clustering on raw values (spend dominates): standardize and log-transform skewed features.
2. Too many segments for marketing to execute (keep 4-7).
3. Segments with no action attached.
4. Using redeemers as a segment for measuring campaign effect (selection bias).
5. Never refreshing: re-run quarterly and track movement between segments (a "segment migration" matrix is a strong KPI).

## 8. Claude prompt

```
I uploaded customer-level features for the last 12 months [customer_id,
spend, trips, pl_share, promo_share, category spend shares, ramadan_index].
Log-transform skewed features, standardize, run k-means for k=3..7, show
inertia and silhouette, choose k (4-6), profile segments (size, share of
spend, key features), name them in business terms, and give each segment 3
actions (range, price/promo, CRM). Also propose a rule-based price
sensitivity segmentation as a simpler alternative.
```

## Open data case

UCI Online Retail II (https://archive.ics.uci.edu/dataset/502/online+retail+ii): build customer features (spend, frequency, number of distinct products, share of spend in the top 5 product groups by description keywords, return rate), cluster, and compare the segments with RFM segments from [`../07-data-analysis-and-kpis/analysis/rfm-segmentation.md`](../07-data-analysis-and-kpis/analysis/rfm-segmentation.md).
