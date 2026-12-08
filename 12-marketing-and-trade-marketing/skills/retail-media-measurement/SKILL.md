---
name: retail-media-measurement
description: Measure retail media and CRM campaigns properly - naive ROAS vs incremental ROAS from a randomized holdout, lift, significance test and confidence interval, category cannibalization, new-to-brand buyers, supplier and retailer GP view - and size the holdout for the next test. Use when a user uploads campaign results or asks whether a retail media, app, CRM or coupon campaign worked.
---

# Retail Media Measurement

## Inputs
Per customer (preferred): customer_id, group (test/holdout), brand and category sales before and during, exposed flag, redeemed flag, new_to_brand flag. Or aggregates per group: customers, sales, SD. Spend, supplier margin, retailer margin. For in-store screens: store-level sales for test and control stores.

## Steps
1. Check randomization: compare pre-period spend between groups (difference should be small, not significant).
2. Naive ROAS = attributed sales ÷ spend (for comparability only).
3. Incremental per customer = (test during − holdout during), or DiD with pre-period: (test during − test before) − (holdout during − holdout before).
4. Incremental sales = per-customer increment × test customers; iROAS = incremental ÷ spend.
5. SE = √(sd_t²/n_t + sd_h²/n_h); z; p-value; 95% CI.
6. Category incremental (same method on category sales); cannibalization = 1 − category incr ÷ brand incr.
7. New-to-brand buyers (test − holdout rate × n_t); cost per incremental buyer.
8. GP: supplier (incr brand × supplier margin − spend); retailer (media income + incr category × retailer margin).
9. Next test: holdout size for detecting half the observed effect (α 5%, power 80%).

## Output
Results table (delivery, ROAS, lift, incremental, iROAS, CI, p, category effect, new-to-brand, GP views), interpretation, and recommendations (targeting, budget, creative, next test design).

## Rules
Never compare redeemers vs non-redeemers or exposed vs unexposed without randomization. No other brands named in supplier reports. State assumptions.

## Paste-ready prompt
```
I uploaded campaign data per customer [customer_id, group, brand_before,
brand_during, category_before, category_during, new_to_brand] and spend
[SAR]. Check randomization, compute naive ROAS, DiD incremental brand and
category sales, iROAS with z test and 95% CI, cannibalization, new-to-brand
buyers, supplier GP ROI at margin [x] and retailer GP, and the holdout size
to detect half this effect next time.
```

Reference: `12-marketing-and-trade-marketing/04-retail-media.md`, `code/marketing_tools.py`.
