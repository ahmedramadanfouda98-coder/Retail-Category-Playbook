# Category Review | مراجعة الفئة

> **ملخص بالعربي:** مراجعة الفئة هي جلسة دورية (سنوية بالكامل، وربع سنوية مختصرة) تجمع فريق الفئة والمشتريات والمخزون والتسويق وأحيانًا الموردين، لتقييم الأداء مقابل الأهداف واتخاذ قرارات التشكيلة والسعر والعروض والمساحة. نجاحها يعتمد على حزمة بيانات جاهزة قبل الاجتماع بأسبوع، أسئلة واضحة، وسجل قرارات بمسؤول وتاريخ. الملف يشرح أنواع المراجعات، الجدول الزمني، محتوى حزمة البيانات، دور الموردين مع الانتباه لقواعد المنافسة، وجدول الأعمال.

---

## 1. Types of review

| Review | Frequency | Scope | Decisions |
|---|---|---|---|
| Weekly trading check | Weekly | Top/bottom movers, stock-outs, promo performance | Quick fixes: orders, prices, displays |
| Monthly performance review | Monthly | Scorecard vs plan/LY | Corrective actions, promo tweaks |
| Quarterly business review (QBR) | Quarterly | Strategy progress, supplier performance | Range tweaks, JBP updates |
| Full category review (range review) | Annually (or every 18 months) | All 8 steps | Assortment, space, price architecture, PL, supplier mix |
| Event readiness review | Before Ramadan, back to school, White Friday | Forecast, stock, space, promos | Go/no-go per event plan |

Templates for weekly, monthly and quarterly packs: [`../07-data-analysis-and-kpis/workflow-and-review-templates.md`](../07-data-analysis-and-kpis/workflow-and-review-templates.md).

---

## 2. Full category review timeline (T = reset date in stores)

| Week | Step | Output |
|---|---|---|
| T−20 | Announce review to suppliers; data request (market data, innovation pipeline, cost changes) | Supplier brief |
| T−18 | Internal data pack built (sales, margin, loyalty, space, stock, price, promo) | Fact base |
| T−16 | Supplier presentations (30-45 min each, same template) | Proposals |
| T−14 | Analysis: CDT, ABC by sales and margin, rationalization score, space-to-sales, price ladder | Draft recommendations |
| T−12 | Review meeting: decisions on range, price, space, promo | Decision log |
| T−11 | Supplier feedback: listings, delists, terms | Signed agreements |
| T−10 | Planograms built per store cluster | Planograms |
| T−8 | New items ordered; delist run-down starts | POs, stock plan |
| T−4 | Price changes and shelf labels prepared; store comms | Store pack |
| T | Reset (in waves) | Live |
| T+4 / +8 / +12 | Post-review tracking vs control stores | Results |

---

## 3. Data pack: what to prepare

| Section | Content | Chart |
|---|---|---|
| 1. Market | Category vs market growth, share trend (if market data available) | Line: our sales vs market index |
| 2. Shopper | Penetration, frequency, spend per buyer, segment mix, loyalty switching | Bar by segment |
| 3. Performance | Sales, units, GP, margin %, vs LY and plan; PVM bridge | Waterfall |
| 4. Range | ABC by sales and by margin, rationalization scores, new items at 4/8/12 weeks | Pareto curve |
| 5. Space | Space-to-sales, GP per meter, days of supply | Bar: space share vs sales share |
| 6. Price | Price index by KVI group, ladder issues, elasticity highlights | Line: index by week |
| 7. Promotion | Promo share, NIGP and ROI by event, mechanic | Scatter: depth vs NIGP |
| 8. Supply | In-stock %, fill rate, OTIF, days of cover, aged stock | Heatmap by store cluster |
| 9. Suppliers | Scorecard per supplier | Table |
| 10. Recommendations | Per lever, with quantified impact | Summary table |

---

## 4. Working with suppliers

**Category captain**: a leading supplier helps with analysis and recommendations. **Category validator**: a second supplier challenges them.

Rules:

1. The retailer owns the decisions and the data pack. Supplier input is advice.
2. Never share one supplier's confidential terms, costs or plans with another. Competition law applies (in KSA the General Authority for Competition; in UAE the Ministry of Economy). Ask your legal team for the house rules.
3. Give every supplier the same template and time slot. Score proposals against the category strategy, not against who pays more.
4. Record decisions and the reasons; share each supplier's outcome with that supplier only.

### Supplier presentation template (ask for this)

1. Market and shopper trends for the category (their data)
2. Their performance in our stores vs market (share gap)
3. Innovation pipeline with launch dates and support
4. Range proposal: adds and delists **including their own weak SKUs**
5. Promo plan with funding and expected NIGP
6. Cost price changes and justification
7. Supply performance and fixes

---

## 5. Review meeting agenda (90 minutes)

| Time | Item | Lead |
|---|---|---|
| 0-10 | Objectives and scorecard summary | Category manager |
| 10-25 | Shopper and market facts | Insights / analyst |
| 25-45 | Range decisions (adds, delists, fixes) | Category manager |
| 45-60 | Price and promo decisions | Pricing / promo lead |
| 60-75 | Space and supply decisions | Space planning / supply chain |
| 75-85 | Supplier negotiation asks | Buyer |
| 85-90 | Decision log read-back: owner, date | Chair |

### Decision log (Excel)

| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| ID | Decision | Lever | Expected impact (SAR GP/yr) | Owner | Due | Status |

- Overdue flag: `=IF(AND(G2<>"Done",TODAY()>F2),"OVERDUE","")`
- Total expected impact by lever: `=SUMIFS(D:D,C:C,"Range")`

---

## 6. Worked example (synthetic): review outcome summary, coffee category, KSA hypermarket

| Lever | Decision | Expected annual impact |
|---|---|---|
| Range | Delist 38 of 210 SKUs (transfer ~75%); add 9 (specialty beans, capsules compatible, Saudi khawlani coffee) | +310,000 SAR GP |
| Price | Instant coffee KVIs to index 99; capsules +4% | −120,000 + 260,000 SAR GP |
| Promo | Cut promo weeks on instant from 20 to 12; Ramadan Arabic coffee & dates bundle | +140,000 SAR GP |
| Space | Capsules +1.2 m, instant −0.9 m; coffee machines adjacency | +90,000 SAR GP |
| Supply | Safety stock for top 20 at 98% service; supplier fill-rate target 96% | +60,000 SAR GP (fewer lost sales) |
| **Total** | | **+740,000 SAR GP/year** |

Track realized vs expected at +12 weeks; most reviews deliver 50-70% of the expected impact. Scale expectations accordingly.

---

## 7. Common mistakes

- Data pack sent on the morning of the meeting: no one has read it.
- Decisions made, but no owner or date: nothing happens.
- Letting the category captain decide delists of competitors' SKUs.
- Reviewing every category every year at full depth: focus full reviews on the biggest and worst-performing categories; others get a light review.
- No post-review measurement: the team never learns which decisions worked.

## 8. Claude-ready prompt

```
Role: category review facilitator.
Input: category data pack tables (sales by SKU TY/LY/plan, margin, space,
stock, price index, promo events, supplier scorecards).
Tasks:
1. Build a 10-section review summary (market, shopper, performance with
   PVM bridge, range, space, price, promo, supply, suppliers,
   recommendations), each section max 5 bullets with numbers.
2. Draft a decision log: decision, lever, expected annual GP impact
   (show calculation), owner role, due date relative to reset date T.
3. List 5 questions to ask each top-3 supplier.
4. Flag anything that could breach competition rules (sharing one
   supplier's info with another).
Output in markdown, ready to paste into slides.
```

## 9. Practice questions

1. Your review expected +1.0 M SAR GP; at +12 weeks you track +0.55 M annualized. Normal? → Within the usual 50-70% realization; check which lever underdelivered.
2. A supplier asks to see the shelf share their competitor will get. Answer? → No; share only their own outcome. The planogram is visible in store after reset anyway.
3. Why include the supplier's own weak SKUs in their proposal template? → Tests their objectivity and makes room for adds without a fight.
