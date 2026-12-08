# Retail Media | الإعلام التجاري في التجزئة

> **ملخص بالعربي:** الإعلام التجاري (Retail Media) هو بيع مساحات إعلانية للموردين على قنوات المتجر: التطبيق والموقع (نتائج البحث الممولة، البانرات)، الشاشات داخل الفروع، والرسائل للعملاء، وأيضًا خارج قنوات المتجر باستخدام بيانات العملاء. الميزة: نربط الإعلان بالشراء الفعلي. الخطر: مقياس "العائد على الإعلان" (ROAS) يحسب كل مبيعات من رأى الإعلان، حتى من كان سيشتري أصلًا. المقياس الصحيح هو العائد الإضافي (iROAS) من مقارنة مجموعة رأت الإعلان مع مجموعة ضابطة عشوائية لم تره. في المثال: ROAS = 12.2 لكن iROAS = 1.44 فقط.

## 1. Formats and pricing

| Format | Where | Pricing model | Notes |
|---|---|---|---|
| Sponsored products / search | App and website search results | CPC (cost per click), auction | Closest to purchase; watch relevance |
| Display banners | App homepage, category pages | CPM (cost per 1,000 impressions) or fixed | Awareness, launches, events |
| CRM | Push, SMS, email to selected segments | Per send or fixed per campaign | Uses loyalty segments ([`03-customer-segmentation.md`](03-customer-segmentation.md)) |
| In-store digital | Screens at entrance, aisles, checkout | Per screen per week, or CPM by footfall | Ramadan and Eid peaks |
| In-store physical | Gondola ends, floor stickers, sampling | Fixed fee | Classic trade marketing ([`01-shopper-marketing.md`](01-shopper-marketing.md)) |
| Off-site | Social and programmatic using retailer audiences | CPM + data fee | Needs privacy-safe audience matching |

Key definitions:
- **CPM** = cost ÷ impressions × 1,000
- **CTR** = clicks ÷ impressions
- **CPC** = cost ÷ clicks
- **Conversion rate** = orders ÷ clicks
- **ROAS** = attributed sales ÷ spend
- **iROAS** = incremental sales ÷ spend

## 2. Why ROAS misleads

ROAS counts all sales from customers who saw the ad within an attribution window, e.g. 14 days. Many of them would have bought anyway: loyal buyers, people who searched for the brand by name. iROAS needs a counterfactual: a **random holdout** of comparable customers who were eligible but not exposed.

## 3. Worked example: CRM + app campaign for a dairy brand (synthetic)

- 60,000 eligible customers (category buyers), randomly split into test 40,000 and holdout 20,000.
- Spend 50,000 SAR (supplier-funded). Campaign window 4 weeks.
- Measured: brand sales net per customer in the window.

| | Test (exposed) | Holdout |
|---|---|---|
| Customers | 40,000 | 20,000 |
| Brand sales | 612,000 | 270,000 |
| Per customer | 15.30 | 13.50 |
| SD per customer | 60 | 58 |

| Metric | Calculation | Result |
|---|---|---|
| Naive ROAS | 612,000 ÷ 50,000 | **12.24** |
| Lift | 15.30 ÷ 13.50 − 1 | +13.3% |
| Incremental sales | (15.30 − 13.50) × 40,000 | **72,000** |
| iROAS | 72,000 ÷ 50,000 | **1.44** |
| z (difference ÷ SE) | 1.80 ÷ √(60²/40,000 + 58²/20,000) | 3.54 (p < 0.001) |
| 95% CI incremental sales | | 32,000 to 112,000 |

**Supplier view:** at a 40% supplier margin, incremental GP = 28,800 against a cost of 50,000, a loss of 21,200. Unless the campaign builds long-term buyers (check repeat after 8-12 weeks), it doesn't pay.

**Retailer view:**
- Media income 50,000 (high margin).
- Incremental brand sales 72,000 at a 25% margin is 18,000 GP.
- Check the **category**, not just the brand: if 60% of the incremental brand sales were switched from other brands in the store, category incremental sales are only 28,800.

**Actions:**
1. Report iROAS with a confidence interval as standard.
2. Retarget to customers with low brand share but high category spend (highest incremental potential); exclude heavy loyal buyers.
3. Sell outcome-based packages (e.g. guaranteed new-to-brand buyers) once measurement is trusted.

```python
from marketing_tools import iroas
iroas(test_sales=612000, holdout_sales=270000, test_n=40000, holdout_n=20000,
      spend=50000, margin=0.25, test_sd=60, holdout_sd=58)
# iroas 1.44, roas_naive 12.24, z 3.54, CI (32162, 111838)
```

Excel:
- Incremental = `=(TestSales/TestN - HoldSales/HoldN)*TestN`
- SE = `=SQRT(TestSD^2/TestN + HoldSD^2/HoldN)`
- z = `=(TestSales/TestN-HoldSales/HoldN)/SE`
- p = `=2*(1-NORM.S.DIST(ABS(z),TRUE))`

## 4. Holdout design and sample size

Customers needed per group to detect a difference δ in average spend per customer (two-sided α = 5%, power 80%), with a standard deviation of spend of 60:

| Detectable difference δ (SAR per customer) | Equal groups (each) | Holdout with test = 4 × holdout |
|---|---|---|
| 3.0 | 6,280 | 3,925 holdout + 15,698 test |
| 2.0 | 14,128 | 8,830 + 35,320 |
| 1.5 | 25,117 | 15,698 + 62,792 |
| 1.0 | 56,512 | 35,320 + 141,280 |

```python
from marketing_tools import holdout_size
holdout_size(sd=60, min_detectable_diff=1.5)            # (25117, 25117)
holdout_size(sd=60, min_detectable_diff=1.5, ratio=4)   # (15698, 62792)
```

Excel: `=(NORM.S.INV(0.975)+NORM.S.INV(0.8))^2*SD^2*(1+1/Ratio)/Delta^2`.

**Rules:**
- Randomize at customer level before the campaign. Never compare "redeemers vs non-redeemers" or "exposed vs not exposed" after the fact: those groups differ in engagement.
- Keep the holdout the same across all channels in the campaign.
- For in-store screens, where you can't hold out customers, use matched test/control stores and difference-in-differences ([`../09-promotions/03-baseline-and-uplift.md`](../09-promotions/03-baseline-and-uplift.md)).
- Pre-register the KPI (brand sales, category sales, new-to-brand), the window and the test before launch.

## 5. Reporting template for suppliers

| Section | Content |
|---|---|
| Delivery | Impressions, reach, frequency, CTR, CPC/CPM, spend |
| Outcome | Attributed sales and ROAS (for comparability) |
| Incrementality | Lift %, incremental sales, iROAS, 95% CI, new-to-brand buyers |
| Category effect | Incremental category sales (switching from other brands removed) |
| Learnings | Best segments, creative, timing; next test |

Share aggregated results only. Don't reveal which other brands lost sales to the campaign by name.

## 6. Across formats (KSA)

- **Grocery:** the biggest audiences are on the app in Ramadan (iftar planning, late-night orders) and before salary week. Category takeovers ("Ramadan essentials powered by brand X") are common.
- **Pharmacy:** sponsored content must respect health advertising rules (SFDA). Wellness and beauty are the main media categories.
- **Electronics:** high-value search terms ("iPhone", "laptop"). Launch and White Friday campaigns; measure with geo or time-based tests because purchase cycles are long.
- **Fashion:** visual formats, influencer collaborations, Eid and back-to-school; measure new customers and full-price sell-through.
- **DIY:** project content (summer AC maintenance, paint for Eid home refresh); in-store screens in project aisles.

## 7. Common mistakes

1. Selling and reporting ROAS only.
2. No holdout, or a holdout too small to detect realistic effects.
3. Measuring brand sales but ignoring category cannibalization.
4. Showing ads to customers who were always going to buy (heavy loyal buyers).
5. Letting media income hide weak category performance in the P&L. Report it separately from trade terms.

## 8. Claude prompt

Skill: [`skills/retail-media-measurement/SKILL.md`](skills/retail-media-measurement/SKILL.md).

```
I uploaded campaign results per customer [customer_id, group (test/holdout),
brand_sales_during, brand_sales_before, category_sales_during,
category_sales_before, new_to_brand flag] and the spend [SAR]. Compute naive
ROAS, lift, incremental brand and category sales (difference-in-differences
using the before period), iROAS, z test and 95% CI, new-to-brand buyers and
cost per incremental buyer, supplier GP ROI at margin [x], and the holdout
size needed next time to detect half of this effect. Summarize for the
supplier without naming other brands.
```

## Open data case

Dunnhumby "The Complete Journey" includes campaigns (TypeA/B/C) and which households received them. Treat non-recipients with similar pre-period spend as a matched control (not random, so state the bias). Compute incremental spend per household and iROAS with an assumed cost per household. Compare with a naive "received vs not received" difference.
