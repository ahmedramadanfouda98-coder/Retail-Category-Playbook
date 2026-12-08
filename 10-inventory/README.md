# 10 · Inventory | المخزون

> **ملخص بالعربي:** مدير الفئة لا يدير المخزون يوميًا، لكن قراراته (التشكيلة، العروض، السعر، المساحة) تحدد كم مخزون نحتاج وكم سنخسر من نفاد أو تلف. هذا المجلد يشرح بالأرقام: تصنيف ABC/XYZ، مخزون الأمان ونقطة إعادة الطلب، مستوى الخدمة ونسبة التلبية، النفاد والتوفر على الرف، الفاقد والتلف وانتهاء الصلاحية، وأساسيات التنبؤ للتوريد. كل ملف فيه مثال محلول، معادلات Excel، كود Python وSQL، وبرومبت جاهز. الأمثلة وهمية والعملة ريال سعودي.

## Files

| File | What you learn |
|---|---|
| [`01-abc-xyz-classification.md`](01-abc-xyz-classification.md) | Value × variability matrix, thresholds, policy per cell, seasonal trap |
| [`02-safety-stock-and-reorder-point.md`](02-safety-stock-and-reorder-point.md) | Safety stock with demand and lead-time variability, ROP, order-up-to, EOQ, order quantity with case pack/MOQ |
| [`03-service-level.md`](03-service-level.md) | Cycle service vs fill rate, cost of service, targets by role/ABC, newsvendor for fresh and seasonal |
| [`04-stockouts-and-availability.md`](04-stockouts-and-availability.md) | OOS vs OSA, lost sales, phantom stock detection, root causes, weekly OOS routine |
| [`05-shrink-waste-and-expiry.md`](05-shrink-waste-and-expiry.md) | Known vs unknown shrink, waste %, expiry risk, markdown vs waste economics, FEFO, receiving rules |
| [`06-forecasting-for-replenishment.md`](06-forecasting-for-replenishment.md) | Baseline × season × promo, Hijri events, new items by analogy, intermittent demand (Croston), forecast-to-order |
| [`practice-questions.md`](practice-questions.md) | Interview and self-test questions with answers |
| [`code/inventory_tools.py`](code/inventory_tools.py) | All formulas in one tested Python module; runs on the synthetic dataset |
| [`skills/inventory-health/SKILL.md`](skills/inventory-health/SKILL.md) | Claude skill: inventory health check from a stock + sales extract |

## Cheat sheet

| Need | Formula | Excel |
|---|---|---|
| z for service level | z = Φ⁻¹(SL) | `=NORM.S.INV(0.95)` → 1.645 |
| Safety stock (demand var.) | z × σd × √L | `=NORM.S.INV(SL)*sd*SQRT(L)` |
| Safety stock (demand + LT var.) | z × √(L·σd² + d²·σL²) | `=NORM.S.INV(SL)*SQRT(L*sd^2+d^2*sdL^2)` |
| Reorder point | d × L + SS | `=d*L+SS` |
| Order-up-to (periodic) | d × (R+L) + z × √((R+L)·σd² + d²·σL²) | |
| Suggested order | OUT − on hand − on order + backorders, round up to case | `=MAX(MOQ,CEILING.MATH(MAX(0,OUT-OH-OO),Case))` |
| EOQ | √(2·D·S / (c·h)) | `=SQRT(2*D*S/(c*h))` |
| Newsvendor critical ratio | (p − c) / (p − salvage) | `=NORM.INV(CR,mean,sd)` |
| Days of cover | stock units / avg daily sales | |
| Expiry at risk | max(0, stock − daily sales × days to expiry) | |
| Shrink % | (book − physical + recorded waste) at cost / net sales | |

Units: daily demand d and its standard deviation σd, lead time L and review period R in **days**. Convert weekly σ to daily with σ_week / √7 (only if days are independent).

## How this links to the rest

- KPIs: stock turn, days of cover, GMROI, in-stock, fill rate → [`../07-data-analysis-and-kpis/kpi-library.md`](../07-data-analysis-and-kpis/kpi-library.md)
- Forecast methods and accuracy → [`../07-data-analysis-and-kpis/analysis/forecasting-basics.md`](../07-data-analysis-and-kpis/analysis/forecasting-basics.md)
- Promo stock build → [`../09-promotions/01-promo-calendar.md`](../09-promotions/01-promo-calendar.md)
- Supplier fill rate and lead time in negotiations → [`../11-purchasing/`](../11-purchasing/)
