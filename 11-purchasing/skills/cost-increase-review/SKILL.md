---
name: retail-cost-increase-review
description: Review a supplier cost price increase request - build or use a cost structure, apply index changes to get the justified increase, check timing and old-cost stock, compute SAR impact and retail price options with KVI flags, and draft a negotiation position with a symmetric review clause. Use when a user says a supplier asked for a price increase or wants to check cost pass-through, should-cost or landed cost.
---

# Cost Increase Review

## Inputs
Requested increase %, products and annual purchases at cost, cost structure shares (or product type to estimate them), index changes and dates, supplier stock cover at old cost, current net retail price and cost, KVI flag, competitor prices. For imports: FOB, currency, freight, insurance %, duty %, clearance, inland.

## Steps
1. Cost structure: use given shares or estimate (state source/assumption).
2. Justified increase = Σ share × index change; compare with request; SAR difference on annual purchases.
3. Timing: start date = after old-cost stock (supplier cover) is sold; avoid the 8 weeks before Ramadan or major promo periods.
4. Pass-through history (if past data): cumulative index vs cumulative cost changes; flag falls not passed on.
5. Retail options: keep margin % vs keep cash margin; flag KVIs and competitor gaps.
6. Imports: landed cost = FOB × FX + freight + insurance + duty on CIF + clearance + inland; import VAT is recoverable (not cost).
7. Position: accepted %, start date, quarterly symmetric clause with a ±band, supplier efficiency share, questions.

## Output
Table of components and contributions; requested vs justified (%, SAR); timing; retail options; position and 8 questions to ask.

## Rules
Show every formula. Label synthetic or estimated shares. Never share other suppliers' cost data.

## Paste-ready prompt
```
Supplier [x] asks +[y]% on [products], annual purchases [SAR]. Cost structure
[shares or product type] and index changes [values, period, source]. Their
old-cost stock cover is [weeks]. Current cost [..], net retail [..], KVI [y/n],
competitor price [..]. Compute justified increase and SAR gap, timing,
retail options, and a negotiation position with a symmetric quarterly clause.
```

Reference: `11-purchasing/06-cost-price-analysis.md`.
