# 09 - Promotions | العروض الترويجية

> **ملخص بالعربي:** هذا المجلد يغطي دورة العروض كاملة: التخطيط السنوي (تقويم العروض مع مواسم الخليج)، اختيار آلية العرض (خصم مباشر، اشترِ 2 بسعر، هدية، نقاط ولاء)، قياس خط الأساس والزيادة الحقيقية، أثر التهام المبيعات من منتجات أخرى (Cannibalization) والأثر الإيجابي على منتجات مكملة (Halo)، وأخيرًا حساب العائد على العرض. القاعدة الذهبية: العرض الناجح ليس الذي يرفع المبيعات، بل الذي يرفع الربح الإضافي بعد خصم كل التكاليف والآثار الجانبية.

## Files | الملفات

| # | File | What you will be able to do |
|---|---|---|
| 1 | [`01-promo-calendar.md`](01-promo-calendar.md) | Build a 52-week promo calendar with GCC events, slot rules and lead times |
| 2 | [`02-promo-mechanics.md`](02-promo-mechanics.md) | Choose the right mechanic and compute its effective discount and margin |
| 3 | [`03-baseline-and-uplift.md`](03-baseline-and-uplift.md) | Estimate baseline 4 ways and measure true uplift (incl. test vs control) |
| 4 | [`04-cannibalization-and-halo.md`](04-cannibalization-and-halo.md) | Measure cannibalization, pantry loading and halo from basket data |
| 5 | [`05-promo-roi.md`](05-promo-roi.md) | Full promo P&L for retailer and supplier, ROI and go/no-go rules |
| Q | [`practice-questions.md`](practice-questions.md) | 20 practice questions with answers |

## The promo P&L in one picture

```
Promo-period gross profit (incl. supplier funding)
 − Baseline gross profit (what would have sold anyway)
 − Post-promo dip (pantry loading)
 − Cannibalized margin (other SKUs that lost sales)
 + Halo margin (complements and extra trips)
 − Fixed costs (flyer, POS, labour, display fees not covered)
 = NET INCREMENTAL GROSS PROFIT  ← the number that decides
```

## Key formulas

| Metric | Formula |
|---|---|
| Uplift % | `Promo units / Baseline units − 1` |
| Incremental units | `Promo units − Baseline units` |
| Effective discount, buy X get Y free | `Y / (X + Y)` |
| Effective discount, "N for P" | `1 − P / (N × regular price)` |
| Cannibalization rate | `(SKU incremental units − Category incremental units) / SKU incremental units` |
| Promo ROI | `Net incremental GP / Retailer promo investment` |
| Promo sales share (promo intensity) | `Sales on promotion / Total sales` |
| Forward-buy / pantry-loading ratio | `Post-promo unit dip / Promo incremental units` |

## Sources (links only)

- Rossmann Store Sales data: https://www.kaggle.com/c/rossmann-store-sales
- Dunnhumby The Complete Journey: https://www.dunnhumby.com/source-files/
- Saudi Ministry of Commerce, discount and sales licences: https://mc.gov.sa/en/eservices
