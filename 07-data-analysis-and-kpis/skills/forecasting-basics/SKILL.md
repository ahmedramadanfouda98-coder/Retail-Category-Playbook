---
name: retail-forecasting-basics
description: Compare simple demand forecasting methods (naive, seasonal naive, moving average, exponential smoothing, regression with day-of-week/promo/season flags) on a hold-out period and report WAPE, MAPE and bias with a recommended method and safety-stock implication. Use when a user uploads a sales time series and asks for a forecast, forecast accuracy or which method to use.
---

# Forecasting Basics

## Inputs
Required: date or week, quantity (units or sales). Optional: promo flag, holiday/event flags (Ramadan, Eid, salary week, White Friday), price, stock-out flag, store/SKU identifiers.

## Steps
1. Checks: frequency (daily/weekly), gaps, zeros, stock-out periods (flag; don't treat as low demand), outliers.
2. Hold out the most recent period: 6-12 weeks (weekly) or 4-6 weeks of days (daily).
3. Fit on training data and forecast the hold-out with:
   naive; seasonal naive (lag 7 days or 52 weeks); moving average (4); SES (α = 0.3; also try 0.1-0.5); regression on season dummies (day-of-week or week-of-year) + promo + trend (+ event flags if given).
4. Accuracy per method: WAPE = Σ|A−F| / ΣA; MAPE (skip if many small actuals); bias = (ΣF − ΣA) / ΣA.
5. Recommend the method with the lowest WAPE and |bias| < 5%; if none, explain.
6. GCC note: if events like Ramadan exist, warn that 52-week seasonality misplaces them (Hijri shift ~11 days/year) and add event flags.
7. Produce the forward forecast for the requested horizon with the chosen method, and the residual standard deviation for safety stock.

## Output
Accuracy table (method, WAPE, MAPE, bias), chart description (actual vs forecasts), recommendation, forward forecast table, and safety-stock note: SS ≈ z × σ_error × √(lead time in periods), z = 1.65 for 95%.

## Rules
Always evaluate on hold-out, never on training. State that stock-out periods understate demand.

## Paste-ready prompt
```
I uploaded a weekly sales series [week, units, promo_flag?, event flags?].
Hold out the last 12 weeks; compare naive, seasonal naive (52), moving
average (4), SES (alpha 0.3) and a regression with week-of-year/promo/trend;
report WAPE, MAPE, bias; recommend a method; forecast the next 8 weeks; give
the forecast error std for safety stock. Warn about Ramadan shifting.
```

Reference: `07-data-analysis-and-kpis/analysis/forecasting-basics.md`, `code/python/forecasting_basics.py`, `10-inventory/`.
