---
name: retail-kpi-scorecard
description: Build a weekly or monthly retail category KPI scorecard (sales vs last week, last year and plan; gross margin; promo share; in-stock; days of cover; GMROI; price index; supplier fill rate) from an uploaded sales file, then flag exceptions and recommend actions. Use when a user uploads weekly/monthly SKU or category sales data and asks for performance tracking, a dashboard, a scorecard or "how did we do".
---

# Retail KPI Scorecard

## When to use
The user uploads sales data at SKU/category × week (or month) level and wants a performance summary, KPI table or dashboard commentary.

## Inputs
Required (rename the user's columns to these; ask only if a required one is missing):

| Field | Meaning | Common aliases |
|---|---|---|
| year, week (or date) | Period | fiscal_week, wk, period |
| category | Category | dept, class |
| sku | Item | item_code, barcode, article |
| units | Units sold | qty, quantity |
| sales | Net sales (ex VAT) | revenue, net_sales, value |
| cost | Cost of goods | cogs |

Optional: plan_sales, promo_flag or promo_sales, oos_flag / in_stock, on_hand_units, competitor_price, our_price, po qty_ordered/qty_delivered, space_sqm.
If sales include VAT (KSA 15%), divide by 1.15 and say so.

## Steps
1. **Data checks (report first):** periods covered, missing weeks, duplicate rows, negative sales/units, cost > sales rows, categories count. If LY data is missing, say vs-LY cannot be computed.
2. **Pick the period:** the latest complete week unless the user specifies. LW = previous week (week 1 → week 52 of prior year). LY = same week number prior year. Note if Ramadan/Eid falls in TW but not LY (or vice versa).
3. **Compute per category and total:**
   - Sales TW, vs LW %, vs LY %, vs plan %
   - GP = sales − cost; GM % = GP / sales; GM pts vs LY
   - Units; promo share = promo sales / sales
   - In-stock % = 1 − OOS store-weeks / store-weeks (if available)
   - Days of cover = on-hand units / (last 4 weeks units / 28)
   - GMROI (52w) = GP 52w / average inventory at cost; stock turn = COGS 52w / avg inventory
   - Price index = Σ(our price × units) / Σ(comp price × units) × 100
   - Fill rate = delivered / ordered
4. **Traffic lights:** vs LY/plan red < −5%, amber −5..0; in-stock red < 95%, amber < 97%; days of cover red > 35 or < 5; price index red > 103 (KVIs > 102); fill rate red < 92%.
5. **Exceptions (top 10 each, SKU level):** biggest SAR losers vs LY; A-items with OOS; days of cover > 35 with stock value; promo share > 40%; GM % drop > 3 pts.
6. **Diagnose** the main movement with the KPI tree: sales = customers × frequency × spend per trip (if baskets given) or PVM bridge (price, volume, mix).

## Output format
1. **Data notes** (3-5 bullets).
2. **KPI table** (categories as columns, KPIs as rows, total column).
3. **Flags** table (green/amber/red).
4. **Exceptions** tables with SKU, issue, number, suggested owner (category, buying, supply chain, space, marketing).
5. **Commentary**: 5 lines: what happened, why, risk, actions (owner + due), ask.

## Rules
- Never invent numbers or benchmarks; if a KPI can't be computed, write "n/a (missing X)".
- Show formulas used in a short appendix.
- Percentages with one decimal; SAR with thousands separators.
- If the data looks synthetic or is labelled synthetic, keep that label in the output.

## Paste-ready prompt (for chats without skills)
```
Act as a senior category analyst. I uploaded weekly SKU sales [year, week,
category, sku, units, sales (net of VAT), cost, plan_sales?, promo_flag?,
oos_flag?, on_hand_units?]. For the latest complete week: run data checks;
build a KPI table per category and total (sales vs LW/LY/plan, GP, GM % and pts
vs LY, units, promo share, in-stock, days of cover); traffic-light flags
(vs LY/plan < -5% red; in-stock < 95% red; cover > 35 days red); top 10
exceptions (SAR losers vs LY, OOS A-items, high cover, promo share > 40%); and
a 5-line commentary with actions and owners. Use only my data; mark n/a
where a KPI can't be computed; show formulas at the end.
```

Reference: `07-data-analysis-and-kpis/kpi-library.md`, `code/python/kpi_scorecard.py`.
