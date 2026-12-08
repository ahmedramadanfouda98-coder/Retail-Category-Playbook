# Price Perception & Key Value Items (KVIs) | صورة السعر والمنتجات الحساسة

> **ملخص بالعربي:** العميل لا يعرف أسعار آلاف المنتجات، لكنه يتذكر أسعار عدد قليل منها (حليب، أرز، زيت، سكر، حفاضات، مياه). هذه هي المنتجات الحساسة KVIs، وهي التي تبني "صورة السعر" للمتجر. سعّرها بقوة وراقبها أسبوعيًا، واسترجع الهامش من المنتجات الأقل حساسية. الملف يشرح كيف تختار KVIs بنظام نقاط، وكيف توزع أهداف مؤشر السعر حسب الشريحة، مع معادلات Excel وكود Python وبرومبت.

---

## 1. Concept note

**Price perception** is what shoppers *believe* about your prices. It is built from a small set of signals:

1. **KVIs**: the 50-150 items (out of 10,000-40,000) that shoppers know the price of and compare.
2. **Promotional visibility**: flyer depth, number of red tags, app deals.
3. **Store cues**: pallet displays, simple shelf tags, "everyday low price" messaging.
4. **Price consistency**: no surprise jumps on routine items.

**Price-image strategy** by item group (example design):

| Group | Share of SKUs | Share of sales | Target price index vs main competitor | Margin role |
|---|---|---|---|---|
| Core KVIs | 1-2% | 12-20% | 98-100 (never above 100) | Investment |
| Secondary KVIs | 3-5% | 10-15% | 100-102 | Low |
| Background items | 60-70% | 50-60% | 103-108 | Main profit pool |
| Tail / convenience | 25-35% | 10-15% | 108-115 | High |

Price index = our price / competitor price × 100. Bands are illustrative; set your own from margin targets.

### Psychological pricing, used carefully

- **Charm endings** (x.95, x.99): signal value on low-ticket items. In KSA, x.95 and x.50 are common endings. Electronics often use x99 (1,999).
- **Round prices** (50, 100, 250): signal quality; used for premium and gifting.
- **Anchors**: showing "was 89, now 69" or placing a premium item next to mainstream. Anchors must be genuine; Saudi consumer-protection rules and the Ministry of Commerce require real reference prices on discounts.
- **Thresholds**: 9.95 vs 10.25 can matter more than 10.25 vs 10.75. Test with threshold dummies in the elasticity model.

---

## 2. Selecting KVIs: scoring method

Score every SKU on five signals. Use percentile rank (0-1) so units do not matter.

| Signal | Data source | Weight |
|---|---|---|
| Penetration (% of baskets / % of customers buying) | Loyalty or POS basket data | 30% |
| Purchase frequency (buys per customer per year) | Loyalty data | 20% |
| Sales value | POS | 15% |
| Price elasticity (absolute) | [`01-price-elasticity.md`](01-price-elasticity.md) | 15% |
| Competitor visibility (in competitor flyers / apps) | Price monitoring | 20% |

`KVI score = 0.30×PR(pen) + 0.20×PR(freq) + 0.15×PR(sales) + 0.15×PR(|E|) + 0.20×PR(visibility)`

Top 1% by score = core KVIs. Next 3-4% = secondary KVIs. Review twice a year and before Ramadan.

### Worked example (synthetic, KSA grocery, 6 SKUs shown)

| SKU | Penetration | Freq/yr | Sales SAR/wk | abs(E) | Flyer appearances (12 wks) | Score | Group |
|---|---|---|---|---|---|---|---|
| Fresh milk 2 L | 38% | 42 | 95,000 | 1.2 | 12 | 0.88 | Core KVI |
| Water 330 ml × 40 | 27% | 18 | 60,000 | 1.8 | 11 | 0.81 | Core KVI |
| Rice 5 kg | 22% | 9 | 140,000 | 2.1 | 10 | 0.73 | Core KVI |
| Sunflower oil 1.5 L | 18% | 10 | 45,000 | 1.6 | 8 | 0.56 | Secondary |
| Imported cereal 375 g | 4% | 6 | 9,000 | 1.4 | 1 | 0.36 | Background |
| Specialty vinegar | 2% | 3 | 3,000 | 0.7 | 0 | 0.17 | Background |

(Percentile ranks computed across the full list; the scores above are what you get on these 6 rows. The Python below reproduces them.)

### KVIs differ by retail type

| Type | Typical KVIs |
|---|---|
| Grocery (GCC) | Milk, laban, bread, rice, sugar, cooking oil, eggs, water, chicken, tea, diapers |
| Pharmacy | Paracetamol, baby formula, diapers, sunscreen, top 10 vitamins, contact lens solution |
| Electronics | Best-selling phone models, top wireless earbuds, 55" TV, best-selling game console (an HDMI cable is *not* a KVI) |
| Fashion | Basic tee, jeans core fit, school uniform, abaya entry price |
| DIY | Cement bag, white paint 18 L, PVC pipe, extension cable, light bulbs |

---

## 3. Excel template

Sheet `KVI_Score`:

| | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| 1 | SKU | Penetration | Freq | Sales | AbsE | Visibility | Score | Group |
| 2 | Milk 2L | 0.38 | 42 | 95000 | 1.2 | 12 | formula | formula |

Score (G2):

```
=0.3*PERCENTRANK.INC($B$2:$B$500,B2)+0.2*PERCENTRANK.INC($C$2:$C$500,C2)
+0.15*PERCENTRANK.INC($D$2:$D$500,D2)+0.15*PERCENTRANK.INC($E$2:$E$500,E2)
+0.2*PERCENTRANK.INC($F$2:$F$500,F2)
```

Group (H2), using score percentile:

```
=LET(p,PERCENTRANK.INC($G$2:$G$500,G2),IF(p>=0.99,"Core KVI",IF(p>=0.95,"Secondary KVI",IF(p>=0.35,"Background","Tail"))))
```

Index compliance (Sheet `Index`, our price in B, competitor in C, group in D):

```
=IF(D2="Core KVI",IF(B2/C2*100>100,"ABOVE TARGET","OK"),IF(D2="Secondary KVI",IF(B2/C2*100>102,"ABOVE TARGET","OK"),"OK"))
```

---

## 4. Python: KVI scoring

```python
import pandas as pd

WEIGHTS = {"penetration": 0.30, "frequency": 0.20, "sales": 0.15,
           "abs_elasticity": 0.15, "visibility": 0.20}

def kvi_score(df, core_pct=0.01, secondary_pct=0.05):
    d = df.copy()
    d["score"] = sum(w * d[c].rank(pct=True) for c, w in WEIGHTS.items())
    pct = d["score"].rank(pct=True)
    d["group"] = "Background"
    d.loc[pct > 1 - secondary_pct, "group"] = "Secondary KVI"
    d.loc[pct > 1 - core_pct, "group"] = "Core KVI"
    return d.sort_values("score", ascending=False)

sample = pd.DataFrame({
    "sku": ["Milk 2L", "Rice 5kg", "Water 40pk", "Oil 1.5L", "Vinegar", "Cereal"],
    "penetration": [0.38, 0.22, 0.27, 0.18, 0.02, 0.04],
    "frequency": [42, 9, 18, 10, 3, 6],
    "sales": [95000, 140000, 60000, 45000, 3000, 9000],
    "abs_elasticity": [1.2, 2.1, 1.8, 1.6, 0.7, 1.4],
    "visibility": [12, 10, 11, 8, 0, 1],
})
# On 6 rows use wider cut-offs so the example shows all groups
print(kvi_score(sample, core_pct=0.5, secondary_pct=0.6).round(2))
```

### SQL: penetration and frequency from baskets (Instacart schema)

```sql
-- orders(order_id, user_id, ...), order_products__prior(order_id, product_id, ...)
WITH base AS (
  SELECT o.user_id, op.order_id, op.product_id
  FROM order_products__prior op
  JOIN orders o ON o.order_id = op.order_id
),
tot AS (SELECT COUNT(DISTINCT order_id) AS n_orders, COUNT(DISTINCT user_id) AS n_users FROM base)
SELECT b.product_id,
       COUNT(DISTINCT b.order_id) * 1.0 / t.n_orders AS basket_penetration,
       COUNT(DISTINCT b.user_id)  * 1.0 / t.n_users  AS customer_penetration,
       COUNT(DISTINCT b.order_id) * 1.0 / COUNT(DISTINCT b.user_id) AS orders_per_buyer
FROM base b CROSS JOIN tot t
GROUP BY b.product_id, t.n_orders, t.n_users
ORDER BY basket_penetration DESC
LIMIT 200;
```

---

## 5. Open-data case study: find KVIs in Instacart

1. Load `orders.csv`, `order_products__prior.csv`, `products.csv`, `departments.csv`.
2. Run the SQL above. Join product names and departments.
3. Instacart has no prices, so use penetration (50%), orders per buyer (30%) and reorder rate (20%) as the KVI score.
4. Expect produce (bananas, strawberries, avocados) and dairy (milk, eggs) at the top: high-frequency, highly compared items.
5. Output: top 50 KVI candidates with department. Map each to your own assortment.

---

## 6. Common mistakes

- Picking KVIs by sales value only. A 4,000 SAR TV ranks high on sales but may be bought once in 7 years.
- Too many KVIs. 500 "KVIs" means you invest margin everywhere and still lose the price image.
- Matching competitors on KVIs but leaving your private-label equivalent overpriced. Shoppers compare the cheapest option in the bay.
- Changing KVI prices often. Stability builds trust; frequent moves look like manipulation.
- Using fake "was" prices. This breaks consumer protection rules and destroys trust.

## 7. Claude-ready prompt

```
Role: pricing strategist for a GCC grocery chain.
Input: SKU table [sku, category, penetration, purchases_per_customer_year,
weekly_sales_sar, abs_elasticity, competitor_flyer_count_12w,
our_price, competitor_price].
Tasks:
1. Compute KVI score = 0.3*PR(penetration)+0.2*PR(frequency)
   +0.15*PR(sales)+0.15*PR(abs_elasticity)+0.2*PR(flyer_count),
   PR = percentile rank.
2. Top 1% = Core KVI (index target <= 100), next 4% = Secondary
   (<= 102), rest Background (103-108).
3. Price index = our/competitor*100. List every KVI above target and the
   price change needed, with weekly margin cost at current units.
4. Suggest where to recover that margin (background items with low
   elasticity and index below 103).
Output: KVI table, compliance table, margin bridge (investment vs
recovery), max 5 bullets of advice.
```

## 8. Practice questions

1. Why should KVIs be reviewed before Ramadan? → The shopping list changes (dates, laban, vimto-type drinks, oats, cooking cream). New KVIs appear for 6-8 weeks; competitors fight on them.
2. You have 20,000 SKUs. How many core KVIs? → Roughly 1% = ~200 at most; many retailers keep 100-150 core.
3. Our milk index is 104 and basket margin is fine. Why act? → Milk is bought weekly by 38% of shoppers; a visible gap colours their view of the whole store and can cost trips.

## Sources (links only)

- Saudi Ministry of Commerce, e-commerce & consumer protection: https://mc.gov.sa/en
- Instacart dataset: https://www.kaggle.com/c/instacart-market-basket-analysis
