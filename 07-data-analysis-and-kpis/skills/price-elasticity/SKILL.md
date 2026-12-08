---
name: retail-price-elasticity
description: Estimate own-price (and optional cross-price) elasticity per SKU from weekly price and unit history with log-log regression and controls (promo, display, season), check reliability, and classify SKUs as raise candidates, promo engines or hold, with break-even and profit impact. Use when a user uploads price and sales history and asks about elasticity, price sensitivity or which prices to change.
---

# Price Elasticity

## Inputs
Required: sku, week, price (average net price paid or shelf price), units. ≥ 40 weeks and ≥ 3 distinct prices per SKU.
Optional: promo_flag, display/feature flags, season flags (Ramadan, Eid, salary week), unit_cost, competitor or substitute price (for cross-elasticity).

## Steps
1. Checks per SKU: weeks, distinct prices (rounded 0.05), zero-unit weeks (possible stock-outs: exclude), price outliers.
2. Model: ln(units) = a + E·ln(price) + Σ b·controls. Report E, standard error, t = E/SE, R².
3. Reliability: keep if |t| ≥ 2 and E < 0. If price only changes in promo weeks, report a combined "deal elasticity" and say it shouldn't set regular prices.
4. Cross-elasticity: add ln(substitute price); positive coefficient = substitutes.
5. Economics (if cost given; prices incl. 15% VAT → net = /1.15): margin m; break-even uplift for −10% = 0.10/(m − 0.10); predicted uplift = (0.9^E − 1); break-even loss for +5% = 0.05/(m + 0.05); predicted loss = 1 − 1.05^E.
6. Class: raise candidate (|E| < 1 and predicted loss < break-even loss), promo engine (|E| > 2.5 and predicted uplift > break-even), hold, unreliable.

## Output
Table: sku, weeks, prices, E, SE, t, R², margin %, predicted change for −10% and +5%, break-evens, class, action. Then 3-5 bullets; suggest store-cluster tests for raises.

## Rules
Don't extrapolate far outside observed prices. State controls used and missing ones (e.g. no season flags → Ramadan may bias E).

## Paste-ready prompt
```
I uploaded weekly data [sku, week, price, units, promo_flag?, display?,
ramadan?, unit_cost?]. For SKUs with >= 40 weeks and >= 3 prices, fit
ln(units) = a + E ln(price) + controls; report E, SE, t, R2; keep |t| >= 2.
With 15% VAT and unit cost, compute break-even uplift for -10% and loss for
+5% vs predicted; classify raise / promo engine / hold / unreliable and give
actions. Don't invent data.
```

Reference: `08-pricing/01-price-elasticity.md`, `07-data-analysis-and-kpis/analysis/elasticity.md`.
