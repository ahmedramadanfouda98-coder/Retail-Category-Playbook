# Claude Skills for Category Analysis | مهارات Claude الجاهزة للتحليل

> **ملخص بالعربي:** كل مجلد هنا يحتوي ملف `SKILL.md` يعلّم Claude طريقة تحليل محددة خطوة بخطوة: المدخلات المطلوبة، فحص البيانات، المعادلات، شكل المخرجات (جدول مؤشرات + توصية)، والقواعد. يمكنك تثبيتها كمهارات، أو نسخ "البرومبت الجاهز" الموجود أسفل كل ملف ولصقه مع ملف البيانات في أي محادثة.

## How to use

**Option A: as Claude skills.** Copy a skill folder (e.g. `kpi-scorecard/`) into your skills directory (Claude Code: `~/.claude/skills/` or `.claude/skills/` in a project; Claude apps: upload the folder as a custom skill where your plan supports it). Claude loads it when your request matches the `description`.

**Option B: paste-ready prompt.** Open the `SKILL.md`, copy the block under "Paste-ready prompt", attach your CSV/Excel, send.

Try every skill first on the synthetic dataset (`code/python/generate_synthetic_data.py`) or the open datasets, never on confidential files in tools your company hasn't approved.

| Skill | Use it for | Data |
|---|---|---|
| [`kpi-scorecard`](kpi-scorecard/SKILL.md) | Weekly/monthly KPI table vs LW/LY/plan, flags, exceptions, commentary | Weekly SKU sales |
| [`abc-slow-movers`](abc-slow-movers/SKILL.md) | ABC by sales and GP, slow movers, dead stock, value at risk | 52w SKU sales + stock |
| [`new-product-review`](new-product-review/SKILL.md) | 4/8/12-week launch evaluation, keep/fix/delist | Launch sales (+ baskets) |
| [`basket-analysis`](basket-analysis/SKILL.md) | Pairs, lift, adjacency, bundles | Order lines |
| [`rfm-segmentation`](rfm-segmentation/SKILL.md) | Customer segments and actions | Transactions |
| [`forecasting-basics`](forecasting-basics/SKILL.md) | Method comparison, WAPE/bias, forecast, safety stock input | Time series |
| [`promo-effectiveness`](promo-effectiveness/SKILL.md) | Uplift, dip, cannibalization, NIGP, ROI; campaign DiD | Promo history / campaigns |
| [`price-elasticity`](price-elasticity/SKILL.md) | Elasticity per SKU, raise/promo/hold classes | Weekly price + units |
| [`assortment-gaps`](assortment-gaps/SKILL.md) | Under/over-ranged segments, attribute and price-band gaps | Range + sales (+ market) |
| [`store-clustering`](store-clustering/SKILL.md) | Store groups and implications | Store-level features |
| [`category-review-pack`](category-review-pack/SKILL.md) | Monthly/quarterly review pack by audience | Any of the above |

Each skill outputs: data checks → KPI table → flags/exceptions → recommendation with owners, and never invents numbers.
