# Shopper Marketing | تسويق المتسوق

> **ملخص بالعربي:** المستهلك هو من يستخدم المنتج، والمتسوق هو من يشتريه، وغالبًا هما شخصان مختلفان (الأم تشتري حفاضات للطفل). تسويق المتسوق يؤثر على القرار في لحظة الشراء: داخل المتجر، على التطبيق، أو قبل الزيارة (قائمة التسوق، المنشور). ابدأ بمهمة التسوق (تعبئة أسبوعية، شراء سريع، تحضير رمضان)، ثم اختر الأداة المناسبة (عرض ثانوي، تذوق، كوبون شخصي، إعلان على التطبيق)، ثم قِس الأثر الإضافي بمجموعة ضابطة. مثال التذوق يوضح أن الاستهداف ومعدل إعادة الشراء هما ما يجعلان الحملة مربحة.

## 1. Concepts

- **Consumer vs shopper:**
  - Diapers: consumer = baby; shopper = parent, often the mother.
  - Men's grooming: consumer = man; shopper often = spouse in a weekly shop.
  - Pet food: consumer = pet; shopper = owner.

  Shopper marketing targets the shopper's decision at the point of purchase.
- **Missions:**
  - Big weekly/monthly stock-up (salary week around the 27th in KSA)
  - Top-up (bread, milk, laban)
  - Meal for tonight
  - Special occasion (Ramadan iftar, Eid gathering, National Day party)
  - Urgent need (pharmacy, baby)
  - Online scheduled delivery

  Each mission has a different basket, time, store format and sensitivity to promotions.
- **Path to purchase:** trigger → plan (list, flyer, app) → choose store/channel → navigate store or app → choose at shelf (brand, size, price) → pay → use → repeat.
- **Decision tree:** the order in which shoppers decide (e.g. type → brand → size, or price tier → type). It drives shelf layout ([`../01-concepts/shelf-space-and-planogram.md`](../01-concepts/shelf-space-and-planogram.md)) and where activation works.

## 2. Activation toolkit and when to use it

| Objective | Tool | Example |
|---|---|---|
| Trial of new product | Sampling, trial size, money-back guarantee, targeted coupon to category non-buyers | New Greek yogurt: tasting at weekends in high-income clusters |
| Increase basket | Cross-category display, bundles, "complete the meal" | Ramadan iftar bundle: dates + laban + sambousa pastry |
| Win switchers | Personalized coupon to competitor-brand buyers | Coffee brand targets buyers of other brands |
| Trade up | Premium display, sampling, size-price ladder messaging | Premium diapers for newborn lifestage |
| Visibility in peak | Gondola end, floor stand, app homepage | National Day green-packaging display |
| Loyalty and frequency | Points multipliers, subscription | Baby club, pharmacy chronic medication refill reminders |
| Online conversion | Sponsored search, recipe content, "buy again" | Back-to-school lunchbox list |

**Rule:** match the tool to the shopper problem found in the data:
- Low penetration → trial tools.
- Low frequency → reminders and subscriptions.
- Low spend per trip → bundles and trade-up.
- Losing to competitors → switching offers.

## 3. Worked example: is sampling worth it? (synthetic)

New yogurt, net price 4.00, supplier margin 40%. Sample cost 2.50 each including staff.

| | Mass sampling in-store | Targeted (loyalty-selected category buyers who don't buy the brand) |
|---|---|---|
| Samples | 6,000 | 2,000 |
| Cost | 15,000 | 5,000 |
| Trial conversion | 12% → 720 triers | 25% → 500 triers |
| Trial sales (2 units each) | 5,760 | 4,000 |
| Repeat rate | 30% → 216 repeaters | 40% → 200 repeaters |
| Repeat sales (26 units/yr, 50% decay over the year) | 11,232 | 10,400 |
| Total sales 12 months | 16,992 | 14,400 |
| Share truly incremental (vs control stores/customers) | 75% → 12,744 | 85% → 12,240 |
| Supplier GP (40%) | 5,098 | 4,896 |
| **ROI** (GP − cost) ÷ cost | **−66%** | **−2%** (break-even) |

**Reading:**
- Targeting cuts cost by two thirds for almost the same incremental GP.
- Repeat drives value: in the targeted case, raising repeat to 50% gives a positive ROI.
- Sampling pays for high-repeat products (dairy, coffee, diapers), not for occasional ones.
- Measure with control stores or a customer holdout ([`04-retail-media.md`](04-retail-media.md)), not "sales during the event".

Excel layout: one column per scenario, with rows as in the table. Formulas:
- Triers = `=Samples*Conv`
- Repeat sales = `=Triers*Repeat*UnitsYr*Price*Decay`
- ROI = `=(Incr*Margin-Cost)/Cost`

## 4. In-store execution checks

| Check | Target | How |
|---|---|---|
| Display built on time | 100% by day 1 of the event | Store photo with timestamp |
| Correct price and shelf label | 100% | Price audit |
| Stock on display | ≥ 1 day of forecast at all times | Replenishment check, OSA |
| Secondary display location | Agreed location (high traffic) | Planogram/floor plan |
| Removal after event | Within 1 day | Photo |

Non-compliance destroys ROI: an unbuilt display has zero effect but full cost. Link supplier display fees to compliance ([`../11-purchasing/02-trade-terms-and-net-net-cost.md`](../11-purchasing/02-trade-terms-and-net-net-cost.md)).

## 5. Measuring shopper campaigns

- **Store-level:** test vs matched control stores (same cluster, similar trend). Use difference-in-differences ([`../09-promotions/03-baseline-and-uplift.md`](../09-promotions/03-baseline-and-uplift.md)).
- **Customer-level:** random holdout of targeted customers ([`04-retail-media.md`](04-retail-media.md)).
- **KPIs:**
  - Incremental sales and GP for the category, not only the brand
  - New buyers to brand and to category
  - Repeat at 4/8/12 weeks
  - Cost per incremental buyer

SQL: new buyers to a brand during a campaign window (synthetic baskets):

```sql
WITH first_buy AS (
  SELECT b.customer_id, MIN(b.date) AS first_date
  FROM baskets b JOIN products p USING (sku)
  WHERE p.brand = 'Brand C' AND p.category = 'Dairy'
  GROUP BY b.customer_id)
SELECT COUNT(*) AS new_brand_buyers
FROM first_buy
WHERE first_date BETWEEN '2026-03-01' AND '2026-03-31';
```

The synthetic data starts in January 2025, so "first purchase" only means first seen since then. Use at least 6-12 months of look-back in real data.

## 6. Across formats (KSA)

- **Grocery:** Ramadan is the shopper marketing peak: iftar bundles, recipe content, night-time shopping after taraweeh, delivery slots. Salary week drives stock-up missions.
- **Pharmacy:** advice-driven. Pharmacist recommendation, chronic refill reminders and lifestage programs (baby, diabetes care) matter more than displays. Some product categories have advertising restrictions: check SFDA rules.
- **Electronics:** research online, buy in store (or the other way round). Demo zones, comparison content, financing offers (BNPL), and the White Friday and back-to-school peaks.
- **Fashion:** Eid and wedding seasons; visual merchandising and try-on; social media and influencer content drives store visits.
- **DIY:** project-based missions (summer AC maintenance, home renovation before Ramadan). Workshops and project guides with complete shopping lists.

## 7. Common mistakes

1. Choosing the tool before diagnosing the problem (penetration vs frequency vs spend).
2. Measuring "sales during the event" with no control group.
3. Measuring only the brand, not the category (switching within the category isn't growth for the retailer).
4. Mass activation where targeting is possible.
5. Ignoring execution compliance.

## 8. Claude prompt

```
I uploaded loyalty KPIs for brand [x] vs category [penetration, frequency,
spend per trip, repeat rate, switching] and a list of activation options with
costs. Diagnose the main shopper problem (penetration, frequency, spend,
switching), recommend 3 activations matched to it with a target segment, and
build a 12-month value model for each (cost, trial, repeat, incremental share,
GP, ROI) with break-even repeat rate. Propose the measurement design (control
stores or customer holdout). Show formulas.
```

## Open data practice

Instacart (https://www.kaggle.com/c/instacart-market-basket-analysis): find products with high "reorder" rates (high repeat) vs low. Simulate a sampling campaign for a high- and a low-repeat product with the model above, and show why repeat drives ROI.
