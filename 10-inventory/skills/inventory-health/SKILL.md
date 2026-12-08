---
name: retail-inventory-health
description: Run an inventory health check from SKU-level stock, sales and lead-time data - ABC/XYZ, days of cover, overstock and dead stock, safety stock and reorder points by service target, out-of-stock lost sales, phantom stock, expiry risk and shrink - and return a KPI table with prioritized actions. Use when a user uploads stock and sales data and asks about overstock, stockouts, safety stock, reorder points, expiry or inventory health.
---

# Inventory Health Check

## Inputs
Required: sku, store_id or location, daily or weekly units sold, on_hand, unit_cost.
Optional: on_order, lead time history (order_date, delivered_date), oos_flag, promo_flag, lots with expiry_date, write-offs with reason, case_pack, MOQ, shelf capacity, category role, net price.

## Steps
1. Data checks: date range, missing weeks (fill 0), negative stock, OOS periods (exclude from demand).
2. ABC by value (start-of-band, 80/95) and XYZ by CV of weekly demand (0.5/1.0) at the ordering level; deseasonalize if an event calendar is given.
3. Days of cover = on_hand ÷ avg daily sales; flag overstock (cover > 2 × (review + lead time) + SS days, or > sellable shelf life) and dead stock (no sales 12+ weeks with stock).
4. Safety stock = z × √(L·σd² + d²·σL²), z by target (A 98%, B 95%, C 90% unless the user gives targets); ROP = d·L + SS; order-up-to = d(R+L) + SS. Compare with current on_hand + on_order.
5. OOS: system in-stock %, sales-weighted in-stock, gross lost sales = baseline × OOS days × net price.
6. Phantom stock: positive stock and a zero-sales run with P = e^(−rate × run) < 1%.
7. Expiry (if lots): FEFO waste per lot; expiry risk ratio = on_hand ÷ (daily sales × days to expiry).
8. Shrink (if counts/write-offs): unknown, known, total at cost and % of net sales.

## Output
1. KPI table: stock value, days of cover, turn, in-stock %, weighted in-stock, lost sales, overstock value, dead stock value, value at expiry risk, shrink %.
2. ABC/XYZ matrix with value.
3. Top 20 action lists: reorder now, reduce/stop orders, transfer, markdown, count (phantom), delist candidates.
4. SS/ROP table for A items with current vs recommended.
5. Assumptions and data gaps.

## Rules
Never invent numbers; label assumptions (substitution rate, holding rate 25%). Prices incl. 15% VAT → net = price / 1.15. Use the Hijri calendar for Ramadan/Eid comparisons.

## Paste-ready prompt
```
I uploaded [sales: sku, store_id, date, units, oos_flag, promo_flag],
[stock: sku, store_id, on_hand, on_order, unit_cost, case_pack],
[po_lines: sku, order_date, delivered_date] and [lots: sku, store_id, units,
expiry_date] (optional). Run an inventory health check: ABC/XYZ, days of
cover, overstock and dead stock, SS/ROP at A 98% / B 95% / C 90%, OOS lost
sales, phantom stock, expiry risk with FEFO. Give a KPI table and the top 20
actions by SAR impact. Show formulas; don't invent data.
```

Reference: `10-inventory/`, `10-inventory/code/inventory_tools.py`.
