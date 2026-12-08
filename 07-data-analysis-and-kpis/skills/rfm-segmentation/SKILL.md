---
name: retail-rfm-segmentation
description: Segment customers with RFM (recency, frequency, monetary) quintile scores into named segments (Champions, Loyal, At risk, Hibernating, Lost...) with value share and a marketing and category action per segment. Use when a user uploads customer transactions or loyalty data and asks for segmentation, churn risk or CRM targeting.
---

# RFM Segmentation

## Inputs
Required: customer_id, order_id (or basket_id), date, value (net sales).
Optional: category per line (for category actions), returns flag, store, nationality/region (keep aggregate; never expose personal data).

## Steps
1. Clean: drop missing customer_id, cancellations/returns (e.g. invoice starting "C"), value ≤ 0. Use the last 12 months only.
2. Snapshot = last date + 1 day. Recency = snapshot − last purchase (days); Frequency = distinct orders; Monetary = sum value.
3. Quintile scores 1-5 (R reversed: most recent = 5). Break ties by rank so quintiles are balanced; if > 40% of customers have 1 order, use fixed F bands (1, 2, 3-4, 5-9, 10+) and say so.
4. Segments by R and F: Champions (R≥4, F≥4), Loyal (R≥3, F≥4), Potential loyalist (R≥4, F 2-3), New (R≥4, F=1), Need attention (R=3, F 2-3), At risk (R≤2, F≥4), About to sleep (R=3, F=1), Hibernating (R≤2, F 2-3), Lost (R≤2, F=1).
5. Summary per segment: customers, share, avg R/F/M, value share.
6. If categories given: categories over-indexed in Champions vs others; categories At-risk customers stopped buying.

## Output
Segment table; 1 action per segment (reward / onboard / win-back / don't spend); top 3 priorities with SAR value at stake (At risk value × expected win-back rate, state assumption); category insights.

## Rules
Aggregate only; do not list individual customers unless the user asks and the data is theirs. Don't recommend discounts to Champions by default.

## Paste-ready prompt
```
I uploaded transactions [customer_id, order_id, date, value]. Clean
(no cancellations, value > 0, last 12 months), compute R/F/M, quintile scores
(R reversed), map to Champions/Loyal/Potential loyalist/New/Need attention/
At risk/About to sleep/Hibernating/Lost, and show customers, value share and
an action per segment. Highlight the 3 biggest opportunities in SAR with
stated assumptions.
```

Reference: `07-data-analysis-and-kpis/analysis/rfm-segmentation.md`, `code/python/rfm_segmentation.py`.
