---
name: retail-category-review-pack
description: Turn category data (sales TY/LY/plan, margin, range, space, price index, promotions, stock, supplier service) into a monthly or quarterly category review pack - scorecard, PVM bridge, range/price/promo/supply findings, decision log - and tailor it for buyers, suppliers or senior management. Use when a user asks to prepare a category review, monthly business review, QBR or a management or supplier presentation.
---

# Category Review Pack

## Inputs
Any of: SKU sales TY/LY/plan (units, sales, cost), promo log, price checks, stock and in-stock data, PO lines (fill/OTIF), space by sub-category, loyalty KPIs, supplier list. Audience: buyers / suppliers / management. Period: month or quarter.

## Steps
1. Scorecard: month and YTD vs LY and plan (sales, GP, GM %, units, share of total, in-stock, price index, promo share, GMROI where possible).
2. PVM bridge vs LY with new and lost items separate.
3. Shopper (if loyalty): penetration, frequency, spend per trip; segment movement.
4. Range: ABC matrix (sales × GP), tail share, new items at 4/8/12 weeks.
5. Promo: NIGP/ROI by mechanic, worst 5 events.
6. Price: KVI index trend, ladder issues.
7. Supply: in-stock by cluster, fill rate/OTIF by supplier, aged stock.
8. Space: space-to-sales and GP per sqm by sub-category.
9. Decisions: max 10, each with lever, expected SAR GP/yr (show calc), owner role, due date.
10. Tailor to audience: management (answer first, 1-3 slides, one bridge, the ask); buyers (exceptions, SKU detail, actions this week); suppliers (their brand vs category/market, shared opportunities, asks both ways, **no other supplier's confidential data**).

## Output
Markdown slide outline: slide title written as the finding, 3-5 bullets with numbers, suggested chart. Then the decision log table. Then "questions to ask suppliers" (5 per top supplier) if relevant.

## Rules
Numbers only from the data; mark gaps. Keep competition-law safety for supplier versions. One message per slide.

## Paste-ready prompt
```
Prepare a monthly category review for [CATEGORY], audience [management /
buyers / supplier X], from the files uploaded. Build: scorecard (month, YTD
vs LY, plan), PVM bridge, range (ABC, new items), promo (NIGP/ROI), price
index, supply (in-stock, OTIF), space productivity, and a decision log with
owners, dates and SAR impact. Write slide titles as findings, max 5 bullets
per slide, suggest a chart per slide. Tailor depth to the audience.
```

Reference: `07-data-analysis-and-kpis/workflow-and-review-templates.md`, `01-concepts/category-review.md`.
