# 12 · Marketing and Trade Marketing | التسويق والتسويق التجاري

> **ملخص بالعربي:** هذا المجلد يربط إدارة الفئة بالتسويق: تسويق المتسوق داخل المتجر وعلى التطبيق، تحليل بيانات برامج الولاء (الانتشار، التكرار، الإنفاق، الاحتفاظ، التحول بين العلامات)، تقسيم العملاء، الإعلام التجاري للتجزئة (Retail Media) وقياس العائد الحقيقي بمجموعة ضابطة، وخطط الأعمال المشتركة مع الموردين (JBP). كل ملف فيه مثال محلول بالأرقام، معادلات Excel، كود Python وSQL، وبرومبت جاهز. الأمثلة وهمية والعملة ريال سعودي.

## Files

| File | What you learn |
|---|---|
| [`01-shopper-marketing.md`](01-shopper-marketing.md) | Shopper vs consumer, missions, path to purchase, activation toolkit, sampling economics, measurement |
| [`02-loyalty-data.md`](02-loyalty-data.md) | Loyalty data model, KPIs, sales decomposition, retention, switching, share of wallet, SQL on synthetic baskets |
| [`03-customer-segmentation.md`](03-customer-segmentation.md) | RFM, need/mission, lifestage, price sensitivity, category-behaviour clusters, activation per segment |
| [`04-retail-media.md`](04-retail-media.md) | Formats, pricing (CPM/CPC/CPA), ROAS vs iROAS, holdout test design and sample size, closed-loop reporting |
| [`05-joint-business-plans.md`](05-joint-business-plans.md) | JBP structure, growth bridge, shared KPIs, investment pot, quarterly review template |
| [`practice-questions.md`](practice-questions.md) | Self-test with worked answers |
| [`code/marketing_tools.py`](code/marketing_tools.py) | Loyalty KPIs, decomposition, retention, switching, iROAS with significance, holdout size, JBP bridge |
| [`skills/`](skills/) | Claude skills: loyalty insights, retail media measurement, JBP builder |

## Cheat sheet

| Metric | Formula |
|---|---|
| Category sales | Buyers × frequency × spend per trip |
| Penetration | Category buyers ÷ active customers |
| Retention rate | Buyers in both periods ÷ buyers in period 1 |
| Share of wallet (proxy) | Customer's category spend ÷ customer's total spend with us |
| ROAS | Attributed sales ÷ media spend |
| iROAS | (Test sales per customer − holdout sales per customer) × test customers ÷ spend |
| Campaign GP ROI | (Incremental sales × margin − cost) ÷ cost |
| Holdout size per group | (z₁₋α/₂ + z_power)² × σ² × 2 ÷ δ² |

## Data privacy

Use loyalty data within your company's consent and privacy rules. In Saudi Arabia the Personal Data Protection Law applies (SDAIA: https://sdaia.gov.sa). Share only aggregated, anonymized insights with suppliers; never customer-level data.
