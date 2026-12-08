# 11 · Purchasing and Supplier Management | المشتريات وإدارة الموردين

> **ملخص بالعربي:** هذا المجلد للمشتري ومدير الفئة في التعامل مع الموردين: التحضير للتفاوض (الحقائق، الأهداف، البديل الأفضل، خطة التنازلات)، الشروط التجارية وحساب "التكلفة الصافية الصافية" بعد كل الخصومات والحوافز، شروط الدفع وقيمتها النقدية، بنك أسئلة جاهز للاجتماعات، بطاقة تقييم الموردين بالأوزان والمعادلات، وتحليل سعر التكلفة (طلبات رفع الأسعار، مؤشرات المواد الخام، تكلفة الاستيراد). كل الأرقام أمثلة وهمية والعملة ريال سعودي، والأسعار بدون ضريبة القيمة المضافة لأن الضريبة ليست تكلفة على التاجر المسجل.

## Files

| File | What you learn |
|---|---|
| [`01-negotiation-preparation.md`](01-negotiation-preparation.md) | Fact base, supplier view, objectives (MDO/LAA), BATNA and ZOPA, give-get table with SAR values, meeting plan |
| [`02-trade-terms-and-net-net-cost.md`](02-trade-terms-and-net-net-cost.md) | Types of terms, front vs back margin, net-net waterfall, rebate tiers and the cliff, conditional vs unconditional |
| [`03-payment-terms.md`](03-payment-terms.md) | DPO, cash value of days, early-payment discount rate, cash conversion cycle, supply chain finance |
| [`04-questions-to-ask.md`](04-questions-to-ask.md) | Question bank by topic for supplier meetings, plus questions suppliers will ask you |
| [`05-supplier-scorecard.md`](05-supplier-scorecard.md) | KPIs, thresholds, weights, Excel and SQL, synthetic example, review cadence |
| [`06-cost-price-analysis.md`](06-cost-price-analysis.md) | Should-cost model, cost increase requests, index pass-through, landed cost for imports, unit-price comparison |
| [`practice-questions.md`](practice-questions.md) | Self-test with worked answers |
| [`code/purchasing_tools.py`](code/purchasing_tools.py) | All formulas, tested; scorecard runs on the synthetic PO data |
| [`skills/`](skills/) | Claude skills: negotiation prep, supplier scorecard, cost increase review |

## Cheat sheet

| Need | Formula |
|---|---|
| Front margin | (Net retail price − invoice cost) ÷ net retail price |
| Net-net cost | Invoice cost − off-invoice allowances − rebates − fixed fees per unit − value of extra payment days |
| Back margin | Net-net margin − front margin |
| Value of payment days | Annual purchases at cost × days ÷ 365 × cost of capital |
| Early payment discount rate | d ÷ (1 − d) × 365 ÷ (net days − discount days) |
| Cash conversion cycle | DIO + DSO − DPO |
| Justified cost increase | Σ (cost share × index change) |
| Landed cost | FOB × FX + freight + insurance + duty (on CIF) + clearance + inland |

## Competition law

Never share one supplier's prices, terms or plans with another supplier. Don't agree retail prices with suppliers, and don't coordinate with competitors. In Saudi Arabia, the General Authority for Competition enforces the Competition Law: https://gac.gov.sa. Get legal advice on your company's rules.

## Links

- Supplier lead-time variability → safety stock: [`../10-inventory/02-safety-stock-and-reorder-point.md`](../10-inventory/02-safety-stock-and-reorder-point.md)
- Promo funding and break-even funding: [`../09-promotions/05-promo-roi.md`](../09-promotions/05-promo-roi.md)
- Joint business plans: [`../12-marketing-and-trade-marketing/`](../12-marketing-and-trade-marketing/)
- Private label sourcing economics: [`../08-pricing/06-private-label-pricing-and-strategy.md`](../08-pricing/06-private-label-pricing-and-strategy.md)
