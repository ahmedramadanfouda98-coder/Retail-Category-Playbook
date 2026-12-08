# 07 · Data Analysis and KPIs | تحليل البيانات ومؤشرات الأداء

> **ملخص بالعربي:** هذا المجلد هو "مطبخ الأرقام" لمدير الفئة. ستجد فيه:
> 1. **متابعة الأداء** على مستوى المنتج والفئة: لوحات المتابعة، تحليل باريتو وABC حسب المبيعات والربح، المنتجات البطيئة والراكدة، تقييم المنتجات الجديدة بعد 4 و8 و12 أسبوع، وقرار "أبقِ / أصلح / احذف".
> 2. **مكتبة المؤشرات (KPIs):** لكل مؤشر تعريف، معادلة، مثال محلول، كيف تقرأه، النطاق الصحي، والإجراء المطلوب، مع شجرة مؤشرات تربط الربح بمكوناته.
> 3. **مختبرات عملية** على بيانات مفتوحة (Dunnhumby، Instacart، Rossmann، UCI) باستخدام Excel وSQL وPython.
> 4. **روتين العمل:** قائمة أسبوعية، قوالب مراجعة شهرية وربع سنوية، وطريقة العرض للمشترين والموردين والإدارة.
> 5. **مهارات Claude** جاهزة لكل تحليل.
> كل الأرقام في الأمثلة **وهمية/تجريبية** أو من بيانات مفتوحة. العملة: ريال سعودي، والأسعار على الرف تشمل ضريبة القيمة المضافة 15%.

## Start here (30 minutes)

1. `pip install -r code/requirements.txt`
2. `python code/python/generate_synthetic_data.py --out data` (synthetic data only)
3. `python code/python/kpi_scorecard.py --data data --year 2026 --week 20`
4. Open [`templates/category-scorecard.xlsx`](templates/category-scorecard.xlsx), change the year/week cells, and read [`04-category-scorecard-excel.md`](04-category-scorecard-excel.md).
5. Read [`kpi-library.md`](kpi-library.md) and [`kpi-tree.md`](kpi-tree.md).

## A. Tracking by SKU and category

| File | Content |
|---|---|
| [`01-dashboard-design.md`](01-dashboard-design.md) | Weekly dashboard layout, vs LW/LY/plan, Hijri-aligned LY, DAX measures, Power Query steps |
| [`02-pareto-abc-slow-movers-dead-stock.md`](02-pareto-abc-slow-movers-dead-stock.md) | Pareto, ABC by sales and GP (3×3), slow and dead stock rules, value at risk |
| [`03-new-product-performance.md`](03-new-product-performance.md) | 4/8/12-week checkpoints, repeat rate, incrementality, keep/fix/delist |
| [`04-category-scorecard-excel.md`](04-category-scorecard-excel.md) | Excel scorecard with formulas (SUMIFS, LET, XLOOKUP), conditional formatting, worked reading |

## B. KPIs

| File | Content |
|---|---|
| [`kpi-library.md`](kpi-library.md) | 19 core KPIs + 7 supporting: definition, formula, worked example, interpretation, healthy range, action |
| [`kpi-tree.md`](kpi-tree.md) | GP tree (traffic × conversion × basket × margin), log decomposition of change, worked dairy example |

## C. Hands-on labs: [`analysis/`](analysis/)

Basket analysis, RFM, forecasting, promo effectiveness, elasticity, assortment gaps, store clustering, chart guidance.

## D. Workflow

[`workflow-and-review-templates.md`](workflow-and-review-templates.md): weekly checklist (Sunday-Thursday), monthly and quarterly review templates, how to present to buyers, suppliers and management.

## E. Claude skills: [`skills/`](skills/)

11 `SKILL.md` files with paste-ready prompts.

## Code and templates

- [`code/`](code/): Python scripts (synthetic data generator, scorecard, ABC, new products, basket, RFM, forecasting, clustering, Excel builder) and [`code/sql/kpi_queries.sql`](code/sql/kpi_queries.sql).
- [`templates/category-scorecard.xlsx`](templates/category-scorecard.xlsx): live-formula scorecard built on synthetic data.

## Practice

[`practice-questions.md`](practice-questions.md): interview and self-test questions with worked answers.

## Synthetic data dictionary

| Table | Grain | Key columns |
|---|---|---|
| `products` | SKU | sku, sku_name, category, sub_category, brand, brand_type (NB/PL), regular_price (incl. VAT), unit_cost (net), launch_week, supplier |
| `stores` | store | store_id, region, format, selling_area_sqm |
| `space` | store × category | space_sqm, linear_m |
| `sales_weekly` | year × week × store × SKU | units, sales_incl_vat, sales_net, cost, promo_flag, on_hand_units, oos_flag |
| `plan_weekly` | year × week × category | plan_sales_net, plan_gp |
| `po_lines` | PO line | po_id, supplier, sku, order_date, due_date, delivered_date, qty_ordered, qty_delivered |
| `comp_prices` | week × SKU × competitor | week_idx, comp_price |
| `baskets` | basket line (loyalty) | basket_id, customer_id, store_id, date, sku, units, sales_incl_vat |

Ramadan weeks in the synthetic calendar: 2025 weeks 9-13, 2026 weeks 7-11 (Ramadan moves about 11 days earlier each Gregorian year).
