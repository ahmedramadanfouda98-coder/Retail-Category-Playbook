-- =====================================================================
-- KPI queries for the synthetic schema (generate_synthetic_data.py).
-- Tested on SQLite and DuckDB. Load each CSV as a table with the same
-- name (sales_weekly, products, stores, space, plan_weekly, po_lines,
-- comp_prices, baskets). Week index: (year - 2025) * 52 + week.
-- All results from the synthetic data are invented.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Q1. Weekly category KPIs with last week, last year and plan
-- ---------------------------------------------------------------------
WITH cw AS (
  SELECT p.category, s.year, s.week,
         (s.year - 2025) * 52 + s.week                AS week_idx,
         SUM(s.sales_net)                             AS sales,
         SUM(s.sales_net - s.cost)                    AS gp,
         SUM(s.units)                                 AS units,
         SUM(s.sales_net * s.promo_flag)              AS promo_sales,
         AVG(1.0 - s.oos_flag)                        AS in_stock
  FROM sales_weekly s JOIN products p ON p.sku = s.sku
  GROUP BY p.category, s.year, s.week
)
SELECT t.category, t.year, t.week,
       ROUND(t.sales, 0)                                         AS sales_tw,
       ROUND(100.0 * (t.sales / lw.sales - 1), 1)                AS vs_lw_pct,
       ROUND(100.0 * (t.sales / ly.sales - 1), 1)                AS vs_ly_pct,
       ROUND(100.0 * (t.sales / pl.plan_sales_net - 1), 1)       AS vs_plan_pct,
       ROUND(100.0 * t.gp / t.sales, 1)                          AS gm_pct,
       ROUND(100.0 * (t.gp / t.sales - ly.gp / ly.sales), 1)     AS gm_pts_vs_ly,
       ROUND(100.0 * t.promo_sales / t.sales, 1)                 AS promo_share_pct,
       ROUND(100.0 * t.in_stock, 1)                              AS in_stock_pct
FROM cw t
LEFT JOIN cw lw ON lw.category = t.category AND lw.week_idx = t.week_idx - 1
LEFT JOIN cw ly ON ly.category = t.category AND ly.week_idx = t.week_idx - 52
LEFT JOIN plan_weekly pl ON pl.category = t.category AND pl.year = t.year AND pl.week = t.week
WHERE t.year = 2026 AND t.week = 20
ORDER BY t.category;

-- ---------------------------------------------------------------------
-- Q2. ABC by sales and by GP within category (last 52 weeks)
-- ---------------------------------------------------------------------
WITH s52 AS (
  SELECT p.category, s.sku,
         SUM(s.sales_net)            AS sales,
         SUM(s.sales_net - s.cost)   AS gp,
         SUM(s.units) * 1.0 / COUNT(*) AS ros
  FROM sales_weekly s JOIN products p ON p.sku = s.sku
  WHERE (s.year - 2025) * 52 + s.week > 104 - 52
  GROUP BY p.category, s.sku
), cum AS (
  SELECT *,
         SUM(sales) OVER (PARTITION BY category ORDER BY sales DESC ROWS UNBOUNDED PRECEDING)
           / SUM(sales) OVER (PARTITION BY category)  AS cum_sales,
         sales / SUM(sales) OVER (PARTITION BY category) AS own_sales,
         SUM(gp) OVER (PARTITION BY category ORDER BY gp DESC ROWS UNBOUNDED PRECEDING)
           / SUM(gp) OVER (PARTITION BY category)     AS cum_gp,
         gp / SUM(gp) OVER (PARTITION BY category)    AS own_gp
  FROM s52
)
SELECT category, sku, ROUND(sales, 0) AS sales, ROUND(gp, 0) AS gp, ROUND(ros, 1) AS ros,
       CASE WHEN cum_sales - own_sales < 0.80 THEN 'A' WHEN cum_sales - own_sales < 0.95 THEN 'B' ELSE 'C' END
    || CASE WHEN cum_gp - own_gp < 0.80 THEN 'A' WHEN cum_gp - own_gp < 0.95 THEN 'B' ELSE 'C' END AS abc
FROM cum
ORDER BY category, sales DESC;

-- ---------------------------------------------------------------------
-- Q3. Slow movers and dead stock (latest week)
-- ---------------------------------------------------------------------
WITH last_wk AS (SELECT MAX((year - 2025) * 52 + week) AS w FROM sales_weekly),
sku AS (
  SELECT s.sku,
         SUM(CASE WHEN (s.year - 2025) * 52 + s.week = l.w THEN s.on_hand_units END) AS on_hand,
         SUM(CASE WHEN (s.year - 2025) * 52 + s.week > l.w - 4 THEN s.units END) / 28.0 AS daily_units_4w,
         MAX(CASE WHEN s.units > 0 THEN (s.year - 2025) * 52 + s.week END)          AS last_sale_wk,
         MAX(l.w) AS w
  FROM sales_weekly s CROSS JOIN last_wk l
  GROUP BY s.sku
)
SELECT k.sku, p.category, k.on_hand,
       ROUND(k.on_hand * p.unit_cost, 0)                        AS stock_value,
       ROUND(k.on_hand / NULLIF(k.daily_units_4w, 0), 1)        AS days_cover,
       k.w - k.last_sale_wk                                     AS weeks_since_sale,
       CASE WHEN k.w - k.last_sale_wk >= 13 AND k.on_hand > 0 THEN 'DEAD STOCK'
            WHEN k.on_hand / NULLIF(k.daily_units_4w, 0) > 90 THEN 'SLOW MOVER'
            ELSE 'OK' END                                       AS status
FROM sku k JOIN products p ON p.sku = k.sku
ORDER BY status, stock_value DESC;

-- ---------------------------------------------------------------------
-- Q4. Penetration, frequency, spend per trip by category (baskets, last 13 weeks of data)
-- ---------------------------------------------------------------------
WITH b AS (
  SELECT b.*, p.category FROM baskets b JOIN products p ON p.sku = b.sku
  WHERE b.date > (SELECT DATE(MAX(date), '-91 day') FROM baskets)    -- DuckDB: MAX(date) - INTERVAL 91 DAY
), tot AS (SELECT COUNT(DISTINCT customer_id) AS customers, COUNT(DISTINCT basket_id) AS baskets FROM b)
SELECT category,
       ROUND(100.0 * COUNT(DISTINCT customer_id) / MAX(tot.customers), 1)   AS penetration_pct,
       ROUND(100.0 * COUNT(DISTINCT basket_id) / MAX(tot.baskets), 1)       AS basket_penetration_pct,
       ROUND(1.0 * COUNT(DISTINCT basket_id) / COUNT(DISTINCT customer_id), 2) AS trips_per_buyer,
       ROUND(SUM(sales_incl_vat) / COUNT(DISTINCT basket_id), 2)            AS spend_per_trip,
       ROUND(SUM(sales_incl_vat) / COUNT(DISTINCT customer_id), 2)          AS spend_per_buyer
FROM b CROSS JOIN tot
GROUP BY category;

-- Store-level basket size (all categories)
SELECT store_id,
       COUNT(DISTINCT basket_id)                                   AS baskets,
       ROUND(SUM(sales_incl_vat) / COUNT(DISTINCT basket_id), 2)   AS avg_basket_value,
       ROUND(SUM(units) * 1.0 / COUNT(DISTINCT basket_id), 2)      AS items_per_basket
FROM baskets GROUP BY store_id ORDER BY avg_basket_value DESC;

-- ---------------------------------------------------------------------
-- Q5. Supplier fill rate and on-time delivery (OTIF) by supplier
-- ---------------------------------------------------------------------
SELECT supplier,
       COUNT(*)                                                               AS po_lines,
       ROUND(100.0 * SUM(qty_delivered) / SUM(qty_ordered), 1)                AS fill_rate_pct,
       ROUND(100.0 * AVG(CASE WHEN delivered_date <= due_date THEN 1.0 ELSE 0 END), 1) AS on_time_pct,
       ROUND(100.0 * AVG(CASE WHEN delivered_date <= due_date AND qty_delivered >= qty_ordered
                              THEN 1.0 ELSE 0 END), 1)                        AS otif_pct
FROM po_lines
GROUP BY supplier
ORDER BY otif_pct;

-- ---------------------------------------------------------------------
-- Q6. Sales-weighted price index vs competitor by category (latest check)
-- ---------------------------------------------------------------------
WITH chk AS (SELECT MAX(week_idx) AS w FROM comp_prices),
u AS (SELECT sku, SUM(units) AS units FROM sales_weekly
      WHERE (year - 2025) * 52 + week > (SELECT w FROM chk) - 4 GROUP BY sku)
SELECT p.category,
       ROUND(100.0 * SUM(p.regular_price * u.units) / SUM(c.comp_price * u.units), 1) AS weighted_price_index,
       ROUND(100.0 * AVG(p.regular_price / c.comp_price), 1)                          AS simple_price_index
FROM comp_prices c
JOIN products p ON p.sku = c.sku
JOIN u ON u.sku = c.sku
WHERE c.week_idx = (SELECT w FROM chk)
GROUP BY p.category;

-- ---------------------------------------------------------------------
-- Q7. GMROI, stock turn and GP per sqm by category (last 52 weeks)
-- ---------------------------------------------------------------------
WITH s AS (
  SELECT p.category,
         SUM(s.sales_net - s.cost)                       AS gp,
         SUM(s.cost)                                     AS cogs,
         SUM(s.on_hand_units * p.unit_cost) / 52.0       AS avg_inv_cost      -- avg of weekly stock snapshots
  FROM sales_weekly s JOIN products p ON p.sku = s.sku
  WHERE (s.year - 2025) * 52 + s.week > 52
  GROUP BY p.category
), sp AS (SELECT category, SUM(space_sqm) AS sqm FROM space GROUP BY category)
SELECT s.category,
       ROUND(s.gp / s.avg_inv_cost, 2)       AS gmroi,
       ROUND(s.cogs / s.avg_inv_cost, 1)     AS stock_turn,
       ROUND(365.0 / (s.cogs / s.avg_inv_cost), 1) AS days_inventory,
       ROUND(s.gp / sp.sqm, 0)               AS gp_per_sqm_year
FROM s JOIN sp ON sp.category = s.category;

-- ---------------------------------------------------------------------
-- Q8. New product repeat rate (share of buyers who bought on 2+ trips)
-- ---------------------------------------------------------------------
WITH buys AS (
  SELECT b.sku, b.customer_id, COUNT(DISTINCT b.basket_id) AS trips
  FROM baskets b JOIN products p ON p.sku = b.sku
  WHERE p.launch_week > 1
  GROUP BY b.sku, b.customer_id
)
SELECT sku, COUNT(*) AS buyers,
       ROUND(100.0 * AVG(CASE WHEN trips >= 2 THEN 1.0 ELSE 0 END), 1) AS repeat_rate_pct
FROM buys GROUP BY sku ORDER BY repeat_rate_pct DESC;
