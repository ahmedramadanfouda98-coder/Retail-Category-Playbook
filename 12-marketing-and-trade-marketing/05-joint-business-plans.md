# Joint Business Plans (JBP) | خطط الأعمال المشتركة مع الموردين

> **ملخص بالعربي:** خطة الأعمال المشتركة اتفاق سنوي بين المتجر والمورد على أهداف نمو مشتركة (مبيعات الفئة، ربح المتجر، مبيعات المورد)، والأدوات التي ستحقق هذا النمو (منتجات جديدة، مساحة، عروض أفضل، إعلام تجاري، بيانات)، واستثمار كل طرف، ومؤشرات المتابعة، ومراجعة ربع سنوية. الفكرة الأساسية: "جسر النمو" من المبيعات الحالية إلى الهدف، وكل أداة لها رقم بالريال ومالك. لا خطة بدون أرقام ومراجعة.

## 1. Structure of a JBP

1. **Shared ambition:** category growth, retailer GP, supplier sales. One page.
2. **Fact base:** category and brand performance with us vs market; shopper KPIs ([`02-loyalty-data.md`](02-loyalty-data.md)).
3. **Growth bridge:** current run-rate → target, split into levers with SAR values.
4. **Lever plans:** for each lever: actions, timing (Hijri calendar for Ramadan/Eid), owner on each side, KPIs.
5. **Investments:**
   - Supplier: terms, promo funding, media, sampling, merchandisers.
   - Retailer: space, listings, data and insights, execution.
6. **Terms link:** which investments are conditional on which results ([`../11-purchasing/02-trade-terms-and-net-net-cost.md`](../11-purchasing/02-trade-terms-and-net-net-cost.md)).
7. **Governance:** quarterly review, monthly check on top KPIs, escalation path.

## 2. Worked example: hair care supplier (synthetic, same supplier as the negotiation example)

- Current supplier sales with us: 8.4 M SAR net. Target +10% = 9.24 M.
- Category target +7%. Retailer GP target: +0.5 pts margin on the supplier's range.

### Growth bridge

| Lever | How sized | Supplier sales | Category effect |
|---|---|---|---|
| Current run-rate | Last 12 months | 8,400,000 | |
| 2 new SKU listings | 2 SKUs × 40 stores × 50 weeks × 3.5 units × 25 SAR | +350,000 | +210,000 (60% incremental; the rest switches from other brands) |
| Ramadan + Eid visibility (gondola ends, 2 weeks) | 40 stores × 2 weeks × 2,250 SAR incremental per store-week | +180,000 | +120,000 |
| Promo redesign: drop 6 worst events, run 4 better ones | Promo ROI analysis ([`../09-promotions/05-promo-roi.md`](../09-promotions/05-promo-roi.md)) | +120,000 | +80,000, and GP up |
| Retail media + CRM (50,000 spend, target iROAS 3.0 with targeting; last campaign 1.44) | Spend × iROAS | +150,000 | +90,000 |
| **Gap to target (no plan yet)** | | **+40,000** | |
| **Target** | | **9,240,000** | |

```python
from marketing_tools import jbp_bridge
jbp_bridge(8.4e6, 0.10, {"2 new SKUs": 350000, "Ramadan visibility": 180000,
                          "Promo redesign": 120000, "Retail media + CRM": 150000})
# gap to target 40,000
```

**Reading:**
- The plan covers 95% of the gap (800,000 of 840,000). Agree how to close the last 40,000 (e.g. improve fill rate from 93% to 98%, worth about 147,000 gross sales; see the negotiation file).
- Category effect is smaller than supplier effect because part of the supplier's growth comes from other brands. The retailer should judge the plan on category and GP effect, the supplier on brand sales.

### Investments

| Supplier invests | SAR | Retailer invests | Value |
|---|---|---|---|
| Listing support (sampling, launch media) | 60,000 | 2 listings (space from 2 delisted tail SKUs) | Space and listing risk |
| Ramadan visibility fee | 40,000 | Gondola ends in 40 stores, 2 weeks | Opportunity cost of the space |
| Promo funding to break-even on 4 events | 90,000 | Flyer slots, app placements | |
| Retail media and CRM | 50,000 | Loyalty insights package (aggregated) | Analyst time |
| +1.5 pts invoice discount (from negotiation) | 126,000 | Payment terms unchanged | |

### Shared KPIs

| KPI | Baseline | Target | Owner |
|---|---|---|---|
| Supplier net sales | 8.40 M | 9.24 M | Both |
| Category sales growth | +9% | +7% minimum | Retailer |
| Supplier brand penetration among category buyers | 31% | 34% | Both |
| Fill rate (units) | 93% | 98% | Supplier |
| OSA on supplier top 20 SKUs | 94% | 97% | Retailer stores + supplier merchandisers |
| Promo ROI | 0.6 | ≥ 1.0 | Both |
| New SKUs ROS at week 12 | – | ≥ 3.5 units/store/week | Both |
| Retail media iROAS | 1.44 | ≥ 2.5 | Retailer media team |

## 3. Quarterly review template

| Section | Content |
|---|---|
| Scorecard | KPIs vs target YTD, traffic lights ([`../11-purchasing/05-supplier-scorecard.md`](../11-purchasing/05-supplier-scorecard.md)) |
| Bridge tracking | Each lever: planned vs actual SAR to date |
| What worked / what didn't | Max 3 each, with numbers |
| Next quarter | Activity calendar (Ramadan, Eid, summer, back to school, National Day, White Friday) |
| Actions both ways | Owner, date |
| Changes to plan | Re-allocated investments |

Run it with commercial, supply chain and marketing people from both sides. One shared document, updated before each meeting.

## 4. Excel layout

- Sheet `Bridge`: rows = levers, columns = sizing inputs (stores, weeks, ROS, price, incrementality %), with `Supplier SAR = Stores*Weeks*ROS*Price*SKUs` and `Category SAR = Supplier SAR*Incrementality`.
- Sheet `Tracker`: levers × months, plan vs actual, `=SUMIFS(Actual,Lever,A2)/SUMIFS(Plan,Lever,A2)`.
- Sheet `KPIs`: baseline, target, actual, status `=IF(Actual>=Target,"On track",IF(Actual>=Baseline,"Behind","Off track"))`. For KPIs where lower is better, invert.
- Waterfall chart from `Bridge`.

## 5. Across formats

- **Grocery:** JBPs with top 20 suppliers typically cover 50-70% of category sales. Ramadan is the centrepiece; agree plans 4-6 months ahead.
- **Pharmacy:** focus on availability of chronic lines, pharmacist education, OTC seasonality (winter flu, summer sun care), and lifestage programs.
- **Electronics:** launch allocations, demo zones, staff training, price protection, financing campaigns, White Friday stock commitments.
- **Fashion:** wholesale brands: in-season replenishment, markdown support, exclusive capsules for Eid or National Day.
- **DIY:** seasonal projects (summer cooling, garden in winter), trade customer programs, in-store workshops.

## 6. Common mistakes

1. A JBP that is only a list of activities, with no bridge and no numbers.
2. Measuring supplier growth only, ignoring category and retailer GP.
3. Investments not linked to outcomes (fees paid whether or not the display happened).
4. No quarterly review, so the plan is forgotten after signing.
5. Sharing other suppliers' plans or data in the JBP.

## 7. Claude prompt

Skill: [`skills/jbp-builder/SKILL.md`](skills/jbp-builder/SKILL.md).

```
Build a joint business plan for supplier [x] in category [y]. Fact base:
[sales, growth vs category and market, penetration, frequency, fill rate,
promo ROI, terms]. Target: supplier +[a]%, category +[b]%, retailer margin
+[c] pts. Size a growth bridge with levers (listings, visibility, promo
redesign, retail media, availability), showing formulas, supplier vs category
effect (incrementality), investments from both sides, shared KPIs with
baselines and targets, a Hijri-aligned activity calendar, and a quarterly
review template. Flag the remaining gap.
```
