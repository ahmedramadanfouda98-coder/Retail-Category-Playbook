---
name: retail-basket-analysis
description: Market basket analysis on transaction lines - support, confidence and lift for item or category pairs, with adjacency, bundle and promo recommendations. Use when a user uploads basket/order line data (order_id + item) and asks what is bought together, cross-sell, adjacency or bundles.
---

# Basket Analysis

## Inputs
Required: basket_id (order/receipt), item (sku, product name, sub-category or aisle).
Optional: customer_id, date (to split Ramadan/normal), sales, margin per item.

## Steps
1. Checks: baskets, items, average items per basket; de-duplicate item within basket.
2. Level: if > 500 distinct items, aggregate to sub-category/aisle first, or keep top 300 items.
3. For each pair (A, B) with support ≥ min_support (default 0.5% of baskets):
   - support = baskets with A and B / N
   - confidence(A→B) = support / support(A); confidence(B→A)
   - lift = support / (support(A) × support(B))
4. Rank by lift, but show support so tiny pairs aren't over-interpreted.
5. Classify: high lift + high support → adjacency/bundle; high lift + low support → secondary display/recipe; lift < 1 → substitutes (cannibalization risk); high confidence + lift ≈ 1 → popular item, not an affinity.
6. If margin given: average basket GP of baskets containing each KVI candidate → halo ranking for promo selection.
7. If dates given: rerun for Ramadan weeks separately and compare top pairs.

## Output
1. Data summary. 2. Top 20 pairs table (A, B, support, conf A→B, conf B→A, lift, baskets). 3. Substitute pairs (lift < 0.8). 4. Recommendations: 3 adjacencies, 3 bundles, 2 promo picks (with halo logic), 1 test design (test vs control stores).

## Rules
Association ≠ causation: recommend a test for bundle decisions. Never fabricate pairs; report "insufficient support" when needed.

## Paste-ready prompt
```
I uploaded order lines [basket_id, item]. De-duplicate items per basket, keep
pairs with support >= 0.5%, compute support, confidence both ways and lift.
Show top 20 by lift (with support), substitute pairs (lift < 0.8), and give
3 adjacency, 3 bundle and 2 promo recommendations with reasoning, plus one
test-vs-control design to validate a bundle.
```

Reference: `07-data-analysis-and-kpis/analysis/basket-analysis.md`, `code/python/basket_analysis.py`.
