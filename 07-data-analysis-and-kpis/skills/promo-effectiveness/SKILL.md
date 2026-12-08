---
name: retail-promo-effectiveness
description: Evaluate retail promotions end to end - baseline, uplift, post-promo dip, cannibalization, halo, net incremental gross profit, promo ROI for retailer and supplier - and customer campaign effectiveness with a control group (difference-in-differences). Use when a user uploads promo history or campaign data and asks whether promotions worked, promo ROI, or which promos to repeat.
---

# Promo Effectiveness

## Inputs
**Product promos:** weekly table [week, sku, units, regular_price, promo_price (or promo_flag + price), unit_cost], optional category SKUs for cannibalization, supplier funding (scan per unit, fixed fees), fixed promo costs, stock-out flag, baskets for halo.
**Campaigns:** customer-level spend before/during for targeted and control groups, redemptions, coupon value, campaign cost.
Shelf prices in KSA include 15% VAT: net = price / 1.15.

## Steps (product promos)
1. Identify promo events (consecutive promo weeks per SKU).
2. Baseline = median of up to 8 clean weeks before (no promo, not within 2 weeks after a promo); also show 4-week pre-average and LY × trend if LY exists.
3. Uplift % = promo units / baseline − 1; incremental = promo − baseline.
4. Dip = max(0, baseline × 2 − units in the 2 weeks after).
5. Cannibalization = sum of negative changes vs baseline of other SKUs in the sub-category; rate = −rest change / promo SKU incremental; cannibalized margin = Σ lost units × their unit margin.
6. Halo (if baskets): (attach rate in promo baskets − normal) × promo baskets × complement margin.
7. NIGP = promo units × (net promo price − cost + scan funding) + fixed fees − baseline × regular unit margin − dip × regular unit margin − cannibalized margin + halo − fixed costs.
8. Retailer investment = promo units × (net regular − net promo) + fixed costs − funding. ROI = NIGP / investment (n/a if ≤ 0). Subsidized volume % = baseline / promo units. Break-even funding = funding + fees − NIGP.
9. Supplier view (if supplier margin given): (incremental − dip) × supplier unit margin − funding.
10. Rules: repeat (NIGP>0, ROI≥1), redesign (NIGP>0, ROI<1), stop (NIGP<0, not KVI), targeted (subsidized > 60%), unreliable (stock-out).

## Steps (campaigns)
Incremental spend per customer = (targeted during − before) − (control during − before); match control on pre-period spend deciles; ROI = (incremental spend × margin − cost) / cost. Never compare redeemers vs non-redeemers.

## Output
Event table (sku, weeks, mechanic, depth, baseline, uplift, dip, cannibalization, NIGP, investment, ROI, subsidized %, decision); summaries by mechanic, depth band, supplier; waterfall description of best and worst events; 5 recommendations incl. negotiation asks (break-even funding).

## Paste-ready prompt
```
I uploaded weekly promo history [week, sku, units, regular_price,
promo_price, unit_cost, scan_funding?, fixed_fee?]. Prices include 15% VAT.
For each promo event: baseline (median of 8 clean prior weeks), uplift,
2-week dip, cannibalization within sub-category, NIGP, retailer investment,
ROI, subsidized volume, break-even funding; classify repeat/redesign/stop/
targeted. Summarize by mechanic and supplier and give 5 recommendations.
Show formulas.
```

Reference: `09-promotions/`, `07-data-analysis-and-kpis/analysis/promo-effectiveness.md`.
