# New Product Performance at 4 / 8 / 12 Weeks | متابعة المنتجات الجديدة

> **ملخص بالعربي:** كل منتج جديد يدخل بعقد تجربة واضح: أهداف عند الأسبوع 4 و8 و12 (نسبة التوزيع في الفروع، معدل البيع مقابل الهدف، نسبة إعادة الشراء، الهامش، وأثره على الفئة). في الأسبوع 4 نتأكد أن المنتج موجود فعلًا على الرفوف، وفي الأسبوع 8 نصلح السعر أو المكان أو الدعم، وفي الأسبوع 12 نقرر: نُبقي، نُصلح لفترة أخيرة، أو نحذف. الملف فيه قواعد القرار، مثال لثلاثة منتجات، معادلات Excel، وكود Python وSQL.

---

## 1. What to measure

| Metric | Formula | Why |
|---|---|---|
| Distribution % | Stores selling (or ranged with stock) / stores planned | A launch that isn't on shelf can't sell |
| ROS | Units / (stores selling × weeks) | Fair comparison vs target and vs sub-category |
| ROS vs target % | ROS / target ROS | Target = forecast at listing, or sub-category median |
| Trial (penetration) | Buyers / category buyers | Is the shopper finding it? |
| Repeat rate | Buyers with ≥ 2 purchases / buyers | Real product acceptance (needs loyalty data) |
| Margin % | (Sales − cost) / sales, incl. launch support | Launch deals can hide weak base margin |
| Incrementality | Sub-category growth in launch stores vs control stores | Did it grow the category or just cannibalize? |
| Promo dependence | % of units sold on promotion | Launch success bought with discounts? |

## 2. Checkpoints and rules

| Week | Focus | Pass rule | If fail |
|---|---|---|---|
| 4 | Execution | Distribution ≥ 90% **and** ROS ≥ 50% of target | Distribution issue → fix ranging, DC stock, planogram compliance. ROS issue with good distribution → check price vs ladder, shelf position, visibility |
| 8 | Traction | ROS ≥ 75% of target; repeat rate ≥ 70% of category median | Fix: price, facings, secondary display, sampling, retail media; agree supplier support |
| 12 | Decision | ROS ≥ 90% of target **and** repeat ≥ category median **and** margin ≥ category avg − 3 pts | 63-90% → one final fix period of 8 weeks; < 63% (70% of the 90% bar) → delist (supplier exit terms) |

Seasonal launches (Ramadan, back to school): judge on sell-through vs plan by the end of the event instead.

---

## 3. Worked example (synthetic): three launches, KSA supermarket chain (60 stores)

| Metric | Protein yogurt 150 g | Sparkling water lemon 6×330 ml | Baby wash fragrance-free 300 ml |
|---|---|---|---|
| Target ROS (units/store/week) | 12.0 | 8.0 | 3.0 |
| Week 4 distribution | 98% | 72% | 95% |
| Week 4 ROS | 9.6 (80%) | 5.2 (65%) | 1.2 (40%) |
| Week 4 status | ✅ Pass | ⚠️ Fix distribution (17 stores no stock: DC allocation error) | ⚠️ ROS low: on bottom shelf, priced 26.95 vs ladder point 22.95 |
| Week 8 ROS | 10.8 (90%) | 7.1 (89%) | 2.4 (80%) after reprice + eye level |
| Week 8 repeat rate (category median 35%) | 41% | 22% | 38% |
| Week 12 ROS | 11.5 (96%) | 7.0 (88%) | 2.9 (97%) |
| Week 12 repeat | 44% | 21% | 40% |
| Margin vs category avg | +2 pts | −1 pt | +3 pts |
| **Decision** | **KEEP**, extend to all formats | **FIX 8 more weeks**: repeat weak (trial driven by launch promo); test single cans | **KEEP** |

Calculation check (yogurt week 12): 11.5 / 12.0 = 96% ≥ 90% ✓; repeat 44% ≥ 35% ✓; margin +2 pts ≥ −3 ✓ → KEEP.

## 4. Excel template

Sheet `NPD` (one row per new SKU per checkpoint):

| A | B | C | D | E | F | G | H | I | J | K | L |
|---|---|---|---|---|---|---|---|---|---|---|---|
| SKU | Week (4/8/12) | Stores planned | Stores selling | Units in window | Weeks in window | Target ROS | Repeat % | Cat median repeat | Margin % | Cat margin % | Decision |

- Distribution (M): `=D2/C2`
- ROS (N): `=E2/(D2*F2)`
- ROS vs target (O): `=N2/G2`
- Decision (L):

```
=IF(B2=4, IF(M2<0.9,"FIX distribution",IF(O2<0.5,"FIX price/visibility","PASS")),
 IF(B2=8, IF(O2<0.75,"FIX: support/price/space",IF(H2<0.7*I2,"FIX: repeat weak","PASS")),
 IF(AND(O2>=0.9,H2>=I2,J2>=K2-0.03),"KEEP",
 IF(O2>=0.63,"FINAL FIX 8 weeks","DELIST"))))
```

Chart: line of ROS by week since launch for each new SKU against a horizontal target line, with 4/8/12 week markers.

## 5. Python and SQL

Runnable on the synthetic dataset: [`code/python/new_product_tracker.py`](code/python/new_product_tracker.py) (distribution, ROS vs sub-category median at 4/8/12 weeks, margin, repeat rate from baskets, decision text). SQL repeat rate: Q8 in [`code/sql/kpi_queries.sql`](code/sql/kpi_queries.sql).

### Dunnhumby: repeat rate of products first seen in the data after week 30

```sql
WITH first_seen AS (
  SELECT PRODUCT_ID, MIN(WEEK_NO) AS launch_wk FROM transaction_data GROUP BY PRODUCT_ID
), new_p AS (SELECT PRODUCT_ID, launch_wk FROM first_seen WHERE launch_wk > 30),
buys AS (
  SELECT t.PRODUCT_ID, t.household_key, COUNT(DISTINCT t.BASKET_ID) AS trips
  FROM transaction_data t JOIN new_p n ON n.PRODUCT_ID = t.PRODUCT_ID
  WHERE t.WEEK_NO BETWEEN n.launch_wk AND n.launch_wk + 11          -- first 12 weeks
  GROUP BY t.PRODUCT_ID, t.household_key
)
SELECT b.PRODUCT_ID, p.COMMODITY_DESC, COUNT(*) AS buyers_12w,
       AVG(CASE WHEN trips >= 2 THEN 1.0 ELSE 0 END) AS repeat_rate_12w
FROM buys b JOIN product p ON p.PRODUCT_ID = b.PRODUCT_ID
GROUP BY b.PRODUCT_ID, p.COMMODITY_DESC
HAVING COUNT(*) >= 20
ORDER BY repeat_rate_12w DESC;
```

"First seen" is a proxy for launch (the product may have existed before the data window). Use it for practice, and say so in any write-up.

## 6. Examples by retail type

| Type | Checkpoint nuance |
|---|---|
| Grocery | 4/8/12 weeks; repeat is the best signal for consumables |
| Pharmacy | 8/12/26 weeks (lower frequency); pharmacist recommendation and doctor detailing drive adoption |
| Electronics | Launch peak then decay: judge share of sub-category in weeks 1-6 and price erosion; attach rate |
| Fashion | Sell-through by week 2/4/6 vs plan curve; re-order decision at week 3-4 |
| DIY | 12/26 weeks; seasonal fit (e.g. cooling products before summer) |

## 7. Common mistakes

- Judging at week 3, or never judging.
- No distribution check: "low sales" was really "not on the shelf in 30% of stores".
- Launch promo ROS used as the base rate: ROS falls when the promo ends.
- No exit terms agreed at listing: delisting becomes a fight.
- Counting cannibalized sales as success: check sub-category growth vs control stores.

## 8. Claude-ready prompt

Use the skill [`skills/new-product-review/SKILL.md`](skills/new-product-review/SKILL.md).
