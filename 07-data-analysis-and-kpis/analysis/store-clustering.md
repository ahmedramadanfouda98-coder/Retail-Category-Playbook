# Store Clustering (Rossmann) | تجميع الفروع

> **ملخص بالعربي:** بدلًا من بلانوجرام وتشكيلة واحدة لكل الفروع (مقاس واحد لا يناسب أحدًا)، نجمع الفروع المتشابهة في مجموعات حسب حجم المبيعات، مزيج الفئات، استجابة العروض، متوسط الفاتورة، والمنافسة القريبة. ثم نبني لكل مجموعة تشكيلة ومساحة وعروضًا مناسبة. نستخدم خوارزمية k-means بعد توحيد مقاييس المتغيرات، ونختار عدد المجموعات بمؤشري "الكوع" و"السيلويت". الملف يطبقه على بيانات Rossmann والبيانات التجريبية.

---

## 1. Concept note

**Why cluster?** Range, space and promotions differ by store. Building 3-6 clusters gives most of the benefit of store-specific plans at a fraction of the effort.

**Feature types**

| Type | Examples |
|---|---|
| Size and productivity | Weekly sales, sales per sqm, selling area |
| Shopper | Average ticket, customers per day, loyalty mix, nationality mix (GCC), family vs single households |
| Category mix | Share of sales by category (fresh, baby, beauty, electronics) |
| Behaviour | Promo uplift, PL share, weekend share, evening share, Ramadan peak index |
| Environment | Competition distance, mall vs street, tourist/pilgrim area |

**Steps**
1. Build one row per store with 5-10 features (avoid 30 features: noise dominates).
2. Standardize each feature: `z = (x − mean) / std`. Otherwise "weekly sales" (in thousands) swamps "PL share" (0-1).
3. Run k-means for k = 2…8; look at the elbow of inertia and the silhouette score.
4. Profile clusters (mean of each original feature) and **name** them in business language.
5. Validate with the business: do the store groups make sense to operations?

## 2. Worked example (synthetic): 12 stores, 3 clusters (profiles)

| Cluster | Stores | Weekly sales (SAR) | Avg ticket | PL share | Baby share | Promo uplift | Name | Plan implication |
|---|---|---|---|---|---|---|---|---|
| 0 | 3 | 1,450,000 | 185 | 14% | 9% | +45% | "Family hypers" | Widest range, bulk packs, big Ramadan displays |
| 1 | 6 | 420,000 | 72 | 22% | 4% | +80% | "Value neighbourhood" | PL depth, sharp KVIs, promo-led flyer |
| 2 | 3 | 380,000 | 110 | 9% | 3% | +25% | "Premium urban" | Imported/organic range, less promo, convenience meals |

## 3. Data: Rossmann

`train.csv` + `store.csv` (1,115 stores). Feature set used in [`../code/python/store_clustering.py`](../code/python/store_clustering.py): average daily sales, customers, ticket, promo uplift, Saturday share, log competition distance. Add `StoreType` and `Assortment` only to **profile** clusters (they're categorical; don't feed them as numbers).

```bash
python store_clustering.py --source rossmann --data ./rossmann --k 5
python store_clustering.py --source synthetic --data ../../data --k 3
```

The script prints inertia and silhouette for k = 2-7, then cluster profiles. Uses scikit-learn if installed, otherwise a built-in numpy k-means.

Core code:

```python
import numpy as np
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

X = features.to_numpy(float)
Z = (X - X.mean(0)) / X.std(0)
for k in range(2, 8):
    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(Z)
    print(k, round(km.inertia_, 1), round(silhouette_score(Z, km.labels_), 3))
features["cluster"] = KMeans(n_clusters=5, n_init=10, random_state=0).fit_predict(Z)
print(features.groupby("cluster").mean().round(2))
```

## 4. SQL: building the feature table (Rossmann)

```sql
SELECT t.Store,
       AVG(t.Sales)                                              AS avg_sales,
       AVG(t.Customers)                                          AS avg_customers,
       AVG(t.Sales * 1.0 / t.Customers)                          AS avg_ticket,
       AVG(CASE WHEN t.Promo = 1 THEN t.Sales END)
         / AVG(CASE WHEN t.Promo = 0 THEN t.Sales END) - 1        AS promo_uplift,
       SUM(CASE WHEN t.DayOfWeek = 6 THEN t.Sales ELSE 0 END) * 1.0 / SUM(t.Sales) AS saturday_share,
       MAX(s.CompetitionDistance)                                AS competition_distance,
       MAX(s.StoreType) AS store_type, MAX(s.Assortment) AS assortment
FROM train t JOIN store s ON s.Store = t.Store
WHERE t.Open = 1 AND t.Sales > 0
GROUP BY t.Store;
```

## 5. Excel route (no add-ins)

For a quick first cut with ≤ 100 stores:
1. Standardize: `=STANDARDIZE(B2,AVERAGE(B$2:B$101),STDEV.P(B$2:B$101))` per feature.
2. Pick k starting centroids (e.g. 3 typical stores).
3. Distance to each centroid: `=SQRT(SUMXMY2($H2:$M2,H$110:M$110))`.
4. Cluster = position of the minimum distance: `=MATCH(MIN(N2:P2),N2:P2,0)`.
5. New centroids = `AVERAGEIFS` of z-scores by cluster; copy-paste values into the centroid rows; repeat 5-10 times until assignments stop changing.

Or simpler: a rules-based segmentation (e.g. sales band × ticket band) is often good enough to start and easy to explain.

## 6. Reading and using clusters

| Use | How |
|---|---|
| Assortment | Core range for all + cluster-specific modules (e.g. premium module for cluster 2) |
| Space | Planogram versions per cluster (3-5 versions instead of one) |
| Promotions | Allocate promo stock by cluster uplift; deeper flyers where uplift is high |
| Pricing | Zone pricing only where competition and regulation allow; keep KVIs consistent |
| Targets | Compare stores to their cluster peers, not to the chain average |

## 7. Saudi/GCC notes

- Useful local features: nationality mix (from loyalty), share of Ramadan sales, Hajj/Umrah exposure (Makkah, Madinah), compound/residential vs highway, summer drop index.
- Weekend definition differs by country (KSA Fri-Sat; UAE Sat-Sun since 2022): build "weekend share" per local weekend.

## 8. Common mistakes

- Not standardizing features.
- Too many clusters for the organisation to execute (planograms for 12 clusters nobody maintains).
- Clustering on features you can't act on.
- Never refreshing: new competitors and neighbourhood change shift stores between clusters; refresh yearly.

## 9. Claude-ready prompt

Skill: [`../skills/store-clustering/SKILL.md`](../skills/store-clustering/SKILL.md).
