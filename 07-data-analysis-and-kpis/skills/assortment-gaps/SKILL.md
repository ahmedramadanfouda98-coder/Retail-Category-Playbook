---
name: retail-assortment-gaps
description: Find assortment gaps and over-ranged segments by comparing SKU share with sales or market demand share, attribute coverage (organic, sugar-free, sizes, origin) and price-point coverage, then size the opportunity in SAR and suggest adds and removals. Use when a user uploads range and sales data (optionally market data) and asks about range gaps, white space, missing segments or range optimization.
---

# Assortment Gaps

## Inputs
Required: sku, segment (sub-category or CDT node), sales. Optional: market_share by segment (panel data), attributes (organic, size, flavour, claim, origin, price), price, store cluster, app search terms with zero results, loyalty leakage.

## Steps
1. Our sales share and SKU share by segment; range index = SKU share / demand share (demand = market share if given, else our sales share). < 0.7 under-ranged, > 1.3 over-ranged.
2. Fair-share gap SAR = max(0, market share − our share) × our category sales × capture rate (default 50%; state it).
3. Attribute coverage: share of SKUs vs share of sales (and growth) per attribute; flag attributes with sales share ≥ 1.5 × SKU share or strong growth.
4. Price-point coverage: bucket prices into bands per segment; flag empty bands between populated bands (ladder holes) and bands with high sales per SKU.
5. By store cluster if given: gaps may differ (e.g. nationality-specific products).
6. Balance: propose removals from over-ranged segments to fund adds (space-neutral).

## Output
Segment table (sales share, SKU share, market share, range index, flag, gap SAR); attribute table; price-band grid; recommendations: adds (segment, attribute, price point, est. SAR), removals (segment, # SKUs), net SKU change; risks and validation plan (test stores).

## Paste-ready prompt
```
I uploaded my range and sales [sku, segment, sales, price, attributes?] and
market shares by segment [segment, market_share]. Compute SKU share, sales
share, range index (SKU share / market share), flag under (<0.7) and over
(>1.3) ranged segments, size gaps in SAR (capture 50%), check attribute and
price-band coverage, and propose space-neutral adds and removals with risks.
```

Reference: `07-data-analysis-and-kpis/analysis/assortment-gaps.md`, `01-concepts/assortment-and-sku-rationalization.md`.
