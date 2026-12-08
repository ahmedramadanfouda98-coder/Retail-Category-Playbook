# Practice Questions: Inventory | أسئلة تدريبية: المخزون

> **ملخص بالعربي:** أسئلة مقابلات وتمارين مع إجابات محلولة: مخزون الأمان، نقطة الطلب، مستوى الخدمة، النفاد، الفاقد، والتنبؤ. الأرقام وهمية.

**Q1. d = 80/day, σd = 20, L = 4 days fixed, CSL 95%. Safety stock and ROP?**

SS = 1.645 × 20 × √4 = 65.8 ≈ 66. ROP = 80 × 4 + 66 = 386.

**Q2. Same item, but lead time varies with σL = 1.5 days. New SS?**

√(4 × 400 + 6,400 × 2.25) = √(1,600 + 14,400) = √16,000 = 126.5. SS = 1.645 × 126.5 = 208. Supplier reliability triples the safety stock: this is your negotiation case.

**Q3. Your system shows 98% in-stock, but a shelf audit shows 91%. Name three causes and the fix for each.**

(1) Stock in the backroom, not filled: replenishment shift timing and shelf capacity. (2) Phantom stock: zero-sales alerts and counts. (3) Wrong location or secondary display empty: planogram compliance checks. More safety stock fixes none of these.

**Q4. CSL 95% vs fill rate 95%: which needs more stock?**

Usually the CSL. A 95% CSL means a stockout in 1 cycle of 20, but only a few units short each time, so the fill rate is typically 99%+. Hitting a 95% fill rate needs a lower CSL; with small order quantities the two get closer.

**Q5. Bakery item: net price 3.00, cost 1.80, no salvage, demand Normal(500, 100). How many to bake?**

Cu = 1.20, Co = 1.80, CR = 0.40, z = −0.253. Q = 500 − 25 = 475. With an evening markdown recovering 1.20, Co = 0.60, CR = 0.67, z = 0.43, Q = 543.

**Q6. Annual demand 12,000, order cost 200 SAR, unit cost 25, holding 24%. EOQ? Supplier MOQ is 3,000: cost penalty?**

EOQ = √(2 × 12,000 × 200 / 6) = 894. Q/EOQ = 3.35, so the cost ratio is ½ (3.35 + 0.30) = 1.83, i.e. +83% on ordering + holding cost. Negotiate the MOQ down or ask for a discount that covers it. At EOQ, ordering + holding cost = 5,367 SAR/yr, so the penalty is ≈ 4,430 SAR/yr.

**Q7. A dates SKU shows CV = 1.2 over 52 weeks. Is it a Z item?**

Probably not. Ramadan creates the variance. Divide by Hijri-aligned seasonal indices and recompute CV; if it falls below 0.5, treat it as X with a seasonal profile.

**Q8. 120 units on hand, 14 units/day sales, 7 days to expiry. What do you do?**

Sellable = 98, so 22 at risk (ratio 1.22). Options: transfer 22 to a faster store; mark down from day 4-5; stop the next order. Compare GP of markdown vs waste.

**Q9. Shrink: book stock 95,000, count 91,200, recorded waste 6,300 (all at cost), net sales 820,000. Shrink %?**

Unknown = 3,800 (0.46%); known = 6,300 (0.77%); total = 10,100 = 1.23% of net sales.

**Q10. New item analog sells 200/week in 50 stores. You list in 30 stores at a price 5% lower; elasticity −2. Forecast?**

200 × 30/50 × 0.95^(−2) = 120 × 1.108 = 133 units/week.

**Q11. Why should safety stock use forecast error SD, not sales SD?**

Safety stock covers what you can't predict. If the forecast explains Ramadan and promos, the residual error is smaller than raw sales variance, and SS falls. Using sales SD double-counts the predictable part.

**Q12. Electronics store: TV with 45-day import lead time (σL 10 days), 2 units/day, σd 1.5. SS at 95%?**

√(45 × 2.25 + 4 × 100) = √(101.25 + 400) = 22.4. SS = 1.645 × 22.4 = 37 units (18 days of sales). Almost all comes from lead-time variability: consider local distributor stock or air freight for peaks rather than holding 37 TVs per store.

**Q13. Category manager vs replenishment team: who owns what?**

The category manager owns the inputs and targets: range, service targets by role/ABC, promo and event uplifts, new/delisted items, shelf capacity. The replenishment team owns the parameters and execution: forecasts, SS calculation, orders, allocation. Both own the OOS and waste KPIs.

**Q14. What happens to forecasts if you never correct for stockouts?**

Sales during OOS understate demand. The next forecast is lower, so less stock, more OOS: a downward spiral, usually on your best sellers. Remove or impute OOS periods.
