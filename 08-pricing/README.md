# 08 - Pricing | التسعير

> **ملخص بالعربي:** هذا المجلد يشرح التسعير في الريتيل بشكل عملي: مرونة السعر (كم تتغير الكمية عندما يتغير السعر)، سلالم الأسعار بين الماركات والأحجام، صورة السعر لدى العميل والمنتجات الحساسة (KVIs)، الموازنة بين الهامش والحجم، مراقبة أسعار المنافسين، وتسعير العلامة الخاصة. كل ملف فيه مثال رقمي، معادلات Excel، كود Python/SQL، برومبت جاهز لـ Claude، وأخطاء شائعة. الأمثلة بالريال السعودي وبيانات تجريبية واضحة.

## Files | الملفات

| # | File | What you will be able to do |
|---|---|---|
| 1 | [`01-price-elasticity.md`](01-price-elasticity.md) | Understand elasticity, check any promo with break-even before you sign, judge it on category profit (funding, complements, cannibalization, stockpiling), and estimate own- and cross-price elasticity in Excel, SQL and Python |
| 2 | [`02-price-ladders-and-architecture.md`](02-price-ladders-and-architecture.md) | Build good/better/best ladders, size-price curves and price-per-unit checks |
| 3 | [`03-price-perception-and-kvis.md`](03-price-perception-and-kvis.md) | Pick Key Value Items, set a price-image strategy, use charm and anchor pricing safely |
| 4 | [`04-margin-vs-volume.md`](04-margin-vs-volume.md) | Calculate break-even volume for any price move and decide margin vs volume |
| 5 | [`05-competitor-price-monitoring.md`](05-competitor-price-monitoring.md) | Design a price-check basket, compute price index, set response rules |
| 6 | [`06-private-label-pricing-and-strategy.md`](06-private-label-pricing-and-strategy.md) | Position private label tiers, set the gap to national brands, model PL margin mix |
| Q | [`practice-questions.md`](practice-questions.md) | 20 practice questions with answers |
| C | [Live calculator](https://ahmedramadanfouda98-coder.github.io/Retail-Category-Playbook/08-pricing/calculator/) | Promo calculator in Arabic (single HTML file, works offline): margin, gross profit before/after, E, break-even and a verdict |
| T | [`tools/`](tools/) | Pricing toolkit (static, runs in the browser, no uploads): Price Ladder Auditor + Visualizer, Gap Filler, Promo Ladder Checker, Value-per-Active Comparator. See [`tools/README.md`](tools/README.md) |

## Pricing cheat sheet | ملخص المعادلات

| Metric | Formula | Excel |
|---|---|---|
| Arc elasticity (midpoint) | `((Q2-Q1)/((Q1+Q2)/2)) / ((P2-P1)/((P1+P2)/2))` | `=((C3-C2)/AVERAGE(C2:C3))/((B3-B2)/AVERAGE(B2:B3))` |
| Log-log elasticity | slope of `ln(Q)` on `ln(P)` | `=SLOPE(LN(C2:C53),LN(B2:B53))` |
| Break-even uplift for a price cut (SAR per unit) | `discount / (old margin - discount)` | `=I2/(H2-I2)` (promo-check Excel template 1 in `01`) |
| Break-even uplift for a price cut (%) | `d / (m - d)` | `=D/(M-D)` |
| Break-even volume loss for a price rise | `i / (m + i)` | `=I/(M+I)` |
| Price index | `Our price / Competitor price x 100` | `=B2/C2*100` |
| Weighted price index | `SUM(our price x units) / SUM(comp price x units) x 100` | `=SUMPRODUCT(B2:B51,D2:D51)/SUMPRODUCT(C2:C51,D2:D51)*100` |
| Price per unit (per kg / L / 100 ml) | `Shelf price / pack size x base` | `=B2/C2*100` |
| Margin % (on sales) | `(Price ex VAT - Cost) / Price ex VAT` | `=(B2/1.15-C2)/(B2/1.15)` |
| Markup % (on cost) | `(Price ex VAT - Cost) / Cost` | `=(B2/1.15-C2)/C2` |

Where `m` = margin % (as decimal), `d` = price cut as % of the old price, `i` = price increase as % of the old price. Both break-even forms give the same answer: rice at 40 SAR, cost 32, discount 4 SAR → `4 / (8 - 4) = 100%` = `10% / (20% - 10%)`. With supplier funding, use only your part of the discount.

> **VAT note (KSA):** Saudi shelf prices include 15% VAT. Always strip VAT before margin math: `Net price = Shelf price / 1.15`. In UAE VAT is 5% (`/1.05`), Bahrain 10%, Oman 5%, Qatar and Kuwait none at time of writing. Check the current rate before you use it.

## How the pricing files connect

```
Category role (01-concepts) ──► Price strategy per role
         │
         ├─► KVIs & price image (03) ──► Competitor index targets (05)
         ├─► Elasticity (01) ──────────► Margin vs volume decision (04)
         └─► Ladder & PL gaps (02, 06) ─► Assortment & shelf (01-concepts)
```

## Sources (links only)

- Tellis (1988), meta-analysis of price elasticity: https://journals.sagepub.com/doi/10.1177/002224378802500401
- Bijmolt, van Heerde & Pieters (2005), new price elasticity meta-analysis: https://doi.org/10.1509/jmkr.42.2.141.62296
- ZATCA VAT (KSA): https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/default.aspx
- Dunnhumby The Complete Journey: https://www.dunnhumby.com/source-files/
