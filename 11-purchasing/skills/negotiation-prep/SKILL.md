---
name: retail-negotiation-prep
description: Prepare a retail buyer for a supplier negotiation - fact base vs category and market, supplier view, objectives (open, most desirable, walk-away), BATNA and ZOPA, give-get table with SAR values, meeting plan and question list - from supplier performance and terms data. Use when a user asks to prepare for a supplier meeting, annual terms negotiation, price increase talk or joint business plan meeting.
---

# Negotiation Prep

## Inputs
Supplier sales TY/LY, category sales, market growth (if known), front and net-net margin, fill rate/OTIF, promo share and ROI, current terms (invoice discount, rebates, fees, payment days), the supplier's asks (price increase, space, listings), our objectives. Cost of capital (default 8%; state it).

## Steps
1. Fact base table: supplier vs category (vs market) with a one-line story.
2. Supplier view: goals, pressures, their BATNA.
3. Objectives table per variable: open / MDO / walk-away.
4. Our BATNA quantified in SAR GP; the ZOPA in words.
5. Give-get table: each give with value to them and cost to us; each get with value to us (show formulas: discount pts × purchases; days × purchases ÷ 365 × cost of capital; service gains).
6. Meeting plan: opening, agenda, the full package ask, concession steps (decreasing), close and written summary.
7. 10-12 questions to ask (from `11-purchasing/04-questions-to-ask.md`) and 5 tough questions they'll ask, with answers.

## Output
Markdown brief with the sections above; total package value in SAR; risks.

## Rules
Never use or reveal other suppliers' confidential terms or data. No retail price coordination. Mark assumptions. Numbers excl. VAT.

## Paste-ready prompt
```
Prepare me for a negotiation with [supplier] in [category]. Data: [paste fact
base and current terms]. Their asks: [..]. My objectives: [..]. Cost of
capital 8%. Build the fact base and story, supplier view, objectives table
(open/MDO/walk-away), BATNA in SAR, give-get table with SAR values and
formulas, meeting plan with concession steps, 12 questions and 5 tough
questions with answers.
```

Reference: `11-purchasing/01-negotiation-preparation.md`.
