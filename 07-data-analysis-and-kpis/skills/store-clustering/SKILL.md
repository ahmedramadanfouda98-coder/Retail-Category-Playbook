---
name: retail-store-clustering
description: Cluster stores with k-means on standardized features (sales level, productivity, ticket, category mix, promo uplift, PL share, competition) and profile each cluster with business names and range/space/promo implications. Use when a user uploads store-level data and asks to segment or cluster stores, build store groups for planograms, or localize assortment.
---

# Store Clustering

## Inputs
Store-level table (one row per store) or transactions to aggregate. Useful numeric features: weekly sales, sales per sqm, average ticket, customers, category mix shares, PL share, promo uplift, weekend share, Ramadan peak index, competition distance. Categorical (format, region, mall/street) used only for profiling.

## Steps
1. Build 5-10 numeric features; drop highly correlated duplicates (|r| > 0.9); log-transform skewed ones (distance, sales).
2. Standardize (z-scores).
3. k-means for k = 2…8 (n_init ≥ 10); report inertia (elbow) and silhouette; choose k with good silhouette and executable size (3-6).
4. Profile: mean of original features per cluster, store count, categorical mix.
5. Name clusters in business language and list implications: core + modules for range, planogram versions, promo allocation, targets vs peers.
6. Sanity check: list 2-3 example stores per cluster for the user to validate.

## Output
k-selection table; profile table; cluster names with 3 implications each; store-to-cluster list (if ≤ 200 stores); limits (features not available).

## Paste-ready prompt
```
I uploaded store data [store_id, weekly_sales, sqm, avg_ticket, customers,
category mix shares, pl_share, promo_uplift, competition_distance, format,
region]. Standardize numeric features, run k-means for k=2..8, show inertia
and silhouette, pick k (3-6), profile and name clusters, and give range,
space and promo implications per cluster with example stores.
```

Reference: `07-data-analysis-and-kpis/analysis/store-clustering.md`, `code/python/store_clustering.py`.
