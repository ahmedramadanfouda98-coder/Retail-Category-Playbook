# Basket Analysis (Instacart) | تحليل سلة المشتريات

> **ملخص بالعربي:** تحليل السلة يكشف المنتجات التي تُشترى معًا أكثر من الصدفة. ثلاثة مقاييس: الدعم (نسبة السلال التي فيها المنتجان)، الثقة (من بين من اشترى A كم نسبة من اشترى B)، والرفع Lift (هل الارتباط أقوى من الصدفة؛ أكبر من 1 يعني نعم). الاستخدامات: تجاور الرفوف، العروض المجمّعة، توصيات التطبيق، واختيار المنتج المعروض الذي يجذب سلة مربحة. الملف يطبق ذلك على بيانات Instacart بـ SQL وPython وExcel.

---

## 1. Concept note and worked example

For items A and B over N baskets:

- `support(A,B) = baskets with A and B / N`
- `confidence(A→B) = support(A,B) / support(A)`
- `lift(A,B) = confidence(A→B) / support(B) = support(A,B) / (support(A) × support(B))`

**Synthetic example:** 10,000 baskets; diapers in 800; wipes in 1,200; both in 480.

- support(diapers, wipes) = 480 / 10,000 = **4.8%**
- confidence(diapers → wipes) = 480 / 800 = **60%**
- confidence(wipes → diapers) = 480 / 1,200 = **40%**
- lift = 0.048 / (0.08 × 0.12) = **5.0** → bought together 5× more than by chance.

**Use:** place wipes next to diapers; promote diapers and let wipes ride at full price (or bundle). A lift near 1 with high confidence (e.g. bananas → milk) only means milk is in many baskets anyway.

## 2. Data: Instacart Market Basket Analysis

https://www.kaggle.com/c/instacart-market-basket-analysis (Kaggle account needed).

| File | Columns used |
|---|---|
| `orders.csv` | order_id, user_id, eval_set, order_number, order_dow, order_hour_of_day, days_since_prior_order |
| `order_products__prior.csv` | order_id, product_id, add_to_cart_order, reordered (~32M rows) |
| `products.csv` | product_id, product_name, aisle_id, department_id |
| `aisles.csv`, `departments.csv` | names |

Start at **aisle** level (134 aisles) for category adjacency; go to product level for bundles and recommendations. Sample orders if memory is tight.

## 3. SQL: pair counts and lift (aisle level)

```sql
WITH ob AS (               -- one row per order and aisle
  SELECT DISTINCT op.order_id, p.aisle_id
  FROM order_products__prior op JOIN products p ON p.product_id = op.product_id
),
n AS (SELECT COUNT(DISTINCT order_id) AS n FROM ob),
single AS (SELECT aisle_id, COUNT(*) AS cnt FROM ob GROUP BY aisle_id),
pairs AS (
  SELECT a.aisle_id AS a_id, b.aisle_id AS b_id, COUNT(*) AS together
  FROM ob a JOIN ob b ON a.order_id = b.order_id AND a.aisle_id < b.aisle_id
  GROUP BY a.aisle_id, b.aisle_id
)
SELECT aa.aisle AS aisle_a, ab.aisle AS aisle_b,
       p.together * 1.0 / n.n                                 AS support,
       p.together * 1.0 / sa.cnt                              AS conf_a_to_b,
       p.together * 1.0 / sb.cnt                              AS conf_b_to_a,
       (p.together * 1.0 / n.n) / ((sa.cnt * 1.0 / n.n) * (sb.cnt * 1.0 / n.n)) AS lift
FROM pairs p CROSS JOIN n
JOIN single sa ON sa.aisle_id = p.a_id
JOIN single sb ON sb.aisle_id = p.b_id
JOIN aisles aa ON aa.aisle_id = p.a_id
JOIN aisles ab ON ab.aisle_id = p.b_id
WHERE p.together * 1.0 / n.n >= 0.01
ORDER BY lift DESC
LIMIT 50;
```

The self-join is heavy on 32M rows: run it in DuckDB or BigQuery, or on a 10-20% sample of orders.

## 4. Python

Runnable script (works on the synthetic baskets and on Instacart): [`../code/python/basket_analysis.py`](../code/python/basket_analysis.py)

```bash
python basket_analysis.py --source instacart --data ./instacart --level aisle --sample 300000 --min_support 0.01
```

On the synthetic dataset the script recovers the two affinities planted in the generator (milk→laban lift ≈ 1.8; diapers→wipes confidence ≈ 0.7), a good self-test before running on real data.

## 5. Excel / Power Query route (small data)

1. Power Query: load order lines → keep `order_id`, `item` → remove duplicates.
2. Pivot: rows = order_id, columns = item, values = count (0/1). This is a basket matrix (works for up to a few hundred items and ~100k baskets).
3. Support of A: `=COUNTIF(A_col,">0")/ROWS(A_col)`.
4. Pair count: `=COUNTIFS(A_col,">0",B_col,">0")`.
5. Lift: `=(pair/N)/((cntA/N)*(cntB/N))`.
6. Build a pair matrix (items × items) with these formulas and colour-scale the lift.

## 6. Reading and acting

| Pattern | Example | Action |
|---|---|---|
| High lift, high support | Diapers ↔ wipes | Adjacency; bundle; don't promote both at once |
| High lift, low support | Taco shells ↔ salsa | Cross-merchandise secondary display; recipe content |
| High confidence, lift ≈ 1 | Anything → bananas/milk | Not a real affinity; ignore for adjacency |
| Lift < 1 | Two substitute brands | Substitutes: use for cannibalization and range decisions |

**Promo selection:** among KVIs, prefer to promote items whose baskets carry high-margin complements (halo), e.g. compute average basket GP of baskets containing the item.

## 7. Saudi/GCC adaptation

- Ramadan baskets change: dates ↔ laban, vimto-style drinks ↔ sambousa pastry, oats ↔ soup ingredients. Run the analysis separately for Ramadan weeks.
- Eid: chocolates ↔ gift bags, kids' clothes ↔ perfumes (multi-category retailers).
- Quick-commerce apps: small baskets (3-5 items) give weaker but sharper affinities; use for "frequently bought together" carousels.

## 8. Chart guidance

- Network graph (items as nodes, edges = lift > 2) for a workshop visual.
- Heatmap of the top 20 × 20 aisles by lift.
- Table for decisions: pair, support, confidence both ways, lift, action.

## 9. Common mistakes

- Ranking by confidence only: popular items dominate.
- Not de-duplicating items inside a basket (2 units of milk ≠ 2 items).
- Mining tens of thousands of products with tiny support: millions of meaningless rules. Set minimum support and start at aisle level.
- Treating association as causation: a bundle test (test vs control) confirms the effect.

## 10. Claude-ready prompt

Skill: [`../skills/basket-analysis/SKILL.md`](../skills/basket-analysis/SKILL.md).
