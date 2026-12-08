---
name: retail-loyalty-insights
description: Turn loyalty transaction data into category and brand insights - buyers, penetration, frequency, spend per trip, retention, new and lapsed buyers, switching between brands, PL share, share of wallet and customer segments - with a sales decomposition and actions. Use when a user uploads loyalty or customer-level transactions and asks who buys, why sales changed, which customers were lost or how to segment customers.
---

# Loyalty Insights

## Inputs
Transactions: basket_id, customer_id, date, sku, units, sales (state if VAT included; KSA 15%). Products: sku, category, brand, brand_type. Optional: store_id, discount/promo flag, customer attributes, loyalty share of total sales.

## Steps
1. Checks: date range, loyalty coverage (% of total sales if given), duplicates, returns.
2. Periods: two comparable periods; align Ramadan/Eid on the Hijri calendar.
3. KPIs per period for the target category and brand: active customers, buyers, penetration, frequency, spend per trip, spend per buyer, units per trip, price per unit, PL share.
4. Decompose the sales change: buyers × frequency × spend per trip (log contributions, SAR).
5. Retention, new, lapsed; where lapsed buyers still shop with us (share of wallet in other categories).
6. Main-brand switching matrix; net gains/losses by brand pair.
7. Segments: rule-based price sensitivity (promo share, PL share) and/or k-means on standardized behaviour (log spend, trips, PL share, category mix); name segments.
8. Insights (5) and actions (3) with expected SAR where possible.

## Output
KPI table, decomposition bridge, retention box, switching matrix with net flows, segment profile, insights and actions.

## Rules
Aggregate only; never output customer-level data for suppliers. State coverage limits. Don't invent data.

## Paste-ready prompt
```
I uploaded loyalty transactions [basket_id, customer_id, date, sku, units,
sales_incl_vat] and products [sku, category, brand, brand_type]. For category
[x] compare [period A] vs [period B] (Hijri-aligned): KPIs, decomposition of
the sales change, retention/new/lapsed, main-brand switching, PL share, and 4
customer segments with names and actions. Give 5 insights and 3 actions.
```

Reference: `12-marketing-and-trade-marketing/02-loyalty-data.md`, `03-customer-segmentation.md`, `code/marketing_tools.py`.
