---
name: retail-new-product-review
description: Evaluate new product launches at 4, 8 and 12 weeks (distribution, rate of sale vs target, repeat rate, margin, promo dependence, incrementality) and give a keep / fix / delist decision per SKU. Use when a user uploads launch sales data or asks how new items or NPD are performing.
---

# New Product Review (4 / 8 / 12 weeks)

## Inputs
Required: sku, launch_date or launch_week, week, store, units, sales, cost. Target ROS per SKU (if missing, use the median ROS of established SKUs in the same sub-category over the last 13 weeks and say so).
Optional: stores_planned, loyalty baskets (customer_id, basket_id, sku) for trial/repeat, promo_flag, control-store sales for incrementality, category median repeat rate.

## Steps
1. Weeks since launch per SKU; checkpoints reached (4, 8, 12).
2. For each checkpoint window (launch week to launch + n − 1):
   - Distribution % = stores with sales (or stock) / stores planned
   - ROS = units / (selling stores × weeks); ROS vs target %
   - GM % (incl. launch support if given); promo unit share
   - Repeat rate = buyers with ≥ 2 trips / buyers (if baskets)
3. Decision rules:
   - Week 4: distribution < 90% → FIX distribution; ROS < 50% target → FIX price/visibility; else PASS
   - Week 8: ROS < 75% → FIX support/price/space; repeat < 70% of category median → FIX repeat
   - Week 12: ROS ≥ 90% and repeat ≥ median and GM ≥ category avg − 3 pts → KEEP; ROS 63-90% → FINAL FIX 8 weeks; < 63% → DELIST (use exit terms)
4. Incrementality (if control stores): sub-category growth in launch stores − control stores.
5. Promo dependence > 50% of units → warn that ROS may fall after launch support ends.

## Output
Table per SKU: launch week, weeks live, checkpoint, distribution, ROS, ROS vs target, repeat, GM %, promo share, decision, next action with owner (buyer, space, supply chain, marketing). Then 3-5 bullets on portfolio health (success rate, common failure causes).

## Rules
Seasonal launches: judge on sell-through vs plan by end of event, not ROS. Say when data is insufficient (e.g. < 4 weeks).

## Paste-ready prompt
```
I uploaded launch data [sku, launch_week, week, store, units, sales, cost,
target_ros?, baskets?]. For each new SKU compute distribution, ROS vs target,
GM %, promo share and repeat rate at 4/8/12 weeks; apply the rules (w4: dist
>=90% and ROS >=50%; w8: ROS >=75%; w12: ROS >=90% + repeat >= category
median + margin >= avg-3pts = KEEP, 63-90% final fix, <63% delist). Output
one table with decision and next action, then 3 portfolio insights.
```

Reference: `07-data-analysis-and-kpis/03-new-product-performance.md`, `code/python/new_product_tracker.py`.
