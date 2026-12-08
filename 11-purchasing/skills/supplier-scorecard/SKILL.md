---
name: retail-supplier-scorecard
description: Build a weighted supplier scorecard from purchase order lines and commercial KPIs - unit and line fill rate, OTIF, lead-time mean, SD and reliability, quality, GP growth, net-net margin, promo compliance, invoice accuracy - score each KPI 1-5 against thresholds, rate suppliers and propose improvement actions. Use when a user uploads PO or delivery data and asks to evaluate, rank or score suppliers or prepare supplier reviews.
---

# Supplier Scorecard

## Inputs
PO lines: supplier, sku, order_date, due_date, delivered_date, qty_ordered, qty_delivered. Optional per supplier: quality acceptance, GP growth, net-net margin, promo compliance, invoice accuracy, collaboration score. Thresholds and weights (defaults in `11-purchasing/05-supplier-scorecard.md`).

## Steps
1. Data checks: missing delivery dates (open lines excluded), qty_delivered > qty_ordered (cap for fill rate), duplicate lines.
2. Service KPIs per supplier: fill rate units = Σ min(delivered, ordered) ÷ Σ ordered; fill lines; OTIF = on time (delivered ≤ due) AND in full; lead time mean/SD; reliability = share within ±1 day of promised.
3. Score each KPI 1-5 by thresholds; weighted total; rating (> 4.25 strategic, > 3.5 green, > 2.5 amber, else red).
4. Explain gaps (e.g. high unit fill rate but low OTIF: many small shorts and late lines).
5. Safety stock impact of lead-time variability for top SKUs: z × d × σL (units and SAR at cost).
6. Actions: top 3 per amber/red supplier, with owner and KPI target; contract levers (penalty/rebate).

## Output
Scorecard table (KPIs, scores, total, rating, trend if prior period given), gap explanations, SS impact table, action list, and a one-page summary per supplier that can be shared with that supplier only.

## Rules
Don't share one supplier's scorecard with another. Separate supplier faults from our own ordering faults when data allows. Don't invent missing KPIs: mark them "n/a" and reweight.

## Paste-ready prompt
```
I uploaded PO lines [supplier, sku, order_date, due_date, delivered_date,
qty_ordered, qty_delivered] and commercial KPIs per supplier [..]. Compute
fill rate (units, lines), OTIF, lead-time mean, SD and reliability, score each
KPI 1-5 with these thresholds and weights [paste or use defaults], rate
suppliers, explain fill-rate vs OTIF gaps, estimate extra safety stock caused
by lead-time variability for the top 10 SKUs, and give 3 actions per
Amber/Red supplier.
```

Reference: `11-purchasing/05-supplier-scorecard.md`, `11-purchasing/code/purchasing_tools.py`.
