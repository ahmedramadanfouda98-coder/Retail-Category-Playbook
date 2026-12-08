---
name: retail-abc-slow-movers
description: Run Pareto and ABC classification by sales AND gross profit (3x3 matrix), then flag slow movers, dead stock and expiry risk with stock value at risk and actions. Use when a user uploads SKU sales (and optionally stock) data and asks about ABC, Pareto, tail, slow movers, dead stock, aged stock or range clean-up.
---

# ABC by Sales & Margin + Slow Movers / Dead Stock

## Inputs
Required: sku, category (or sub_category), sales (net), cost or gp, period (week/date) covering ≥ 26 weeks (52 preferred).
Optional: units, stores_ranged/store-weeks, on_hand_units, unit_cost, last_sale_date, expiry_date, receipt_date, must_stock flag.

## Steps
1. **Checks:** weeks covered, SKUs with negative GP, SKUs with stock but no sales, duplicates.
2. **ABC within each category** (never across the whole store), twice:
   - Sort by sales desc; start share = (cumulative sales − own sales) / total. A if start < 80%, B if < 95%, else C.
   - Repeat independently on GP (sorted by GP). Negative GP → treat as 0 for classing and flag.
   - Class = ABC_sales + ABC_GP (e.g. AC).
3. **Matrix actions:** AA protect availability; AB/AC check price/cost/KVI status; BA/CA profit earners → visibility; CB niche keep if unique; CC → delist review.
4. **Slow movers:** ROS (units / store-weeks) in bottom 10% of its category, or days of cover = on_hand / (4-week units / 28) > 90 (ambient grocery; > 180 DIY).
5. **Dead stock:** no sale ≥ 13 weeks (26 for DIY/electronics accessories) and on_hand > 0.
6. **Expiry risk** (if expiry data): remaining shelf life < 30% and days of cover > remaining days.
7. **Value at risk:** on_hand × unit_cost per status.

## Output
1. Pareto summary per category: SKUs, % of SKUs making 80% of sales, tail share (bottom 20% SKUs' sales share).
2. 3×3 matrix: count of SKUs and sales share per cell.
3. Exceptions table: sku, class, ROS, days of cover, weeks since sale, stock value, status, action (cut facings / stop re-order / transfer / RTV / markdown ladder −30% then −50% / write off).
4. 5 bullet recommendations with SAR at stake.

## Rules
- Do not recommend delisting must-stock items, items < 12 weeks old, or out-of-season seasonal items: flag them instead.
- State thresholds used; user can change them.
- No invented costs: if cost missing, run ABC on sales only and say GP view is unavailable.

## Paste-ready prompt
```
I uploaded SKU sales for 52 weeks [sku, category, week, units, sales, cost,
on_hand_units?, unit_cost?, store_weeks?]. Within each category run ABC by
sales and separately by GP (A <80%, B <95% cumulative, item takes the band it
starts in), build the 3x3 matrix, flag slow movers (bottom 10% ROS or cover
> 90 days) and dead stock (no sale 13+ weeks with stock), compute stock value
at risk, and give actions per status. Exclude must-stock and new (<12 weeks)
items from delist suggestions. Tables first, then 5 bullets.
```

Reference: `07-data-analysis-and-kpis/02-pareto-abc-slow-movers-dead-stock.md`, `code/python/abc_slow_movers.py`.
