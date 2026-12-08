# Negotiation Preparation | التحضير للتفاوض مع الموردين

> **ملخص بالعربي:** 80% من نتيجة التفاوض تتحدد قبل الاجتماع. حضّر: (1) قاعدة حقائق عن أداء المورد معنا مقارنة بالفئة والسوق، (2) فهم وضع المورد وأهدافه، (3) أهدافك: الهدف المثالي، والحد الأدنى المقبول، (4) البديل الأفضل إذا لم نتفق (BATNA)، (5) جدول "أعطي/آخذ" بقيمة كل بند بالريال لك وللمورد، (6) خطة الاجتماع: من يتكلم، ترتيب البنود، وأي تنازل مقابل ماذا. لا تتنازل أبدًا بدون مقابل.

## 1. The 6-part preparation

1. **Fact base.** Their performance with you vs category and market.
2. **Supplier view.** Their goals, pressures and alternatives.
3. **Objectives.** Most desirable outcome (MDO), least acceptable agreement (LAA), and what you open with.
4. **Power.** Your BATNA (best alternative to a negotiated agreement), their BATNA, the zone of possible agreement (ZOPA).
5. **Give-get table.** Every variable with its value to you and to them.
6. **Meeting plan.** Agenda, roles, opening, concession sequence, what to write down.

## 2. Worked example: annual terms with a hair care supplier (synthetic, pharmacy/HBC chain)

### Fact base (last 12 months)

| Metric | Supplier | Category | Note |
|---|---|---|---|
| Net sales with us | 8.4 M SAR | 52 M | 16.2% share of category |
| Growth vs LY | +6% | +9% | Losing share with us |
| Market growth for supplier (panel) | +10% | +8% | Growing faster outside us |
| Front margin | 22% | 27% | Below category |
| Net-net margin | 28% | 31% | |
| Fill rate (units) | 93% | 97% | 5 pts short of target 98% |
| Promo share of supplier sales | 41% | 30% | Promo-dependent |
| Promo ROI (avg NIGP / investment) | 0.6 | 1.1 | Their promos lose us money |

**Story in one line:** the supplier grows outside us faster than with us, earns us less margin than the category, delivers poorly, and relies on promos that don't pay back.

### Supplier view (prepare from public info and past meetings)

- Wants growth with us to match the market (+10%), more shelf space for a new line, and visibility in Ramadan/Eid gifting.
- Pressures: raw material cost increases (asks +5% price), annual targets from its regional office, competitor brand gaining in pharmacies.
- Their BATNA: push volume through competitors and e-commerce. They can't easily replace a chain that is 16% of the category.

### Objectives

| Variable | Open with | MDO | LAA (walk-away) |
|---|---|---|---|
| Price increase | 0% | 0% | +2.5% with 90-day delay |
| Invoice discount | +2.5 pts | +1.5 pts | +0.5 pts |
| Growth rebate | 3% above +10% | 2% above +8% | 1% above +10% |
| Fill rate | 98% with 3% penalty on shortfall value | 98% with 2% penalty | 97% with review |
| Payment terms | 90 days | 75 days | 60 days (current) |
| Promo funding | Scan funding to break-even on all events | Break-even on 80% of events | Fund the 3 worst events to break-even |

### BATNA and ZOPA

- **Our BATNA:** shift 2 facings per store and Ramadan gondola ends to the number-2 brand (offers +2 pts margin), and grow private label in conditioner. Estimated GP effect if talks fail: −0.4 M SAR sales from this supplier, partly recovered by the number-2 brand and PL. Net GP ≈ +60,000 SAR (synthetic estimate). We can walk away.
- **ZOPA:** they need distribution and growth; we need margin and service. A deal exists if we offer growth opportunities (space, listings, visibility) in exchange for terms.

### Give-get table (values per year, synthetic)

| We give | Value to supplier | Cost to us | We get | Value to us | Cost to supplier |
|---|---|---|---|---|---|
| 2 new SKU listings (no listing fee) | +350 k sales | Space from 2 delisted tail SKUs | +1.5 pts invoice discount | 126,000 | 126,000 |
| Ramadan gondola end, 2 weeks | +180 k sales | Displaces a weaker supplier | Fill rate 98% + 2% penalty | ≈ 32,000 GP from fewer shorts | Logistics cost |
| Data sharing (loyalty insights on their category) | Insight | Analyst time | Payment terms 60 → 75 days | 21,500/yr capital (269 k cash once) | 21,500/yr |
| Joint promo plan with fewer, better events | Higher promo ROI | – | Scan funding to break-even on events | ≈ 90,000 | 90,000 minus their gain from better events |

How the values were calculated:
- Invoice discount: 1.5% × 8.4 M.
- Payment terms: purchases at cost 6.55 M × 15 days ÷ 365 = 269 k of cash; at 8% that is 21.5 k/yr.
- Fill rate: 5% shortfall × 8.4 M × 35% truly lost × 22% margin = 32 k.

**Trade rule:** each give is linked to a get ("if you…, then we…"). Start with low-cost-to-us, high-value-to-them gives.

### Meeting plan

1. **Open (5 min):** shared goal, i.e. grow the supplier to market rate with us.
2. **Facts (10 min):** show the fact base. Use their brand vs category; never other suppliers' terms.
3. **Ask (5 min):** present the full package at once (all asks), then stop talking.
4. **Listen:** note their package; ask "what would make this possible?"
5. **Trade:** concede in decreasing steps (1.0 → 0.5 → 0.25). Never concede twice in a row without a return.
6. **Close:** summarize the agreed points in writing during the meeting; send a signed summary within 24 hours.

Roles: one lead negotiator, one note-taker and calculator (checks every offer's net-net effect live).

## 3. Excel: offer calculator

| Row | Item | Formula |
|---|---|---|
| 1 | Annual supplier sales net | 8,400,000 |
| 2 | Front margin % | 22% |
| 3 | Purchases at cost | `=B1*(1-B2)` |
| 4 | Δ invoice discount pts | input |
| 5 | Value | `=B3*B4` (on purchases) or `=B1*B4` if the term is on sales: be explicit |
| 6 | Δ payment days | input |
| 7 | Value | `=B3*B6/365*CostOfCapital` |
| 8 | Price increase % | input |
| 9 | Cost of increase (if not passed on) | `=B3*B8` |
| 10 | Net package value | `=B5+B7-B9+…` |

Live in the meeting: change any input and the package value updates. This stops "small" concessions adding up unnoticed.

## 4. Across formats (KSA)

- **Grocery:** annual terms usually agreed in Q4; Ramadan plans need agreement 3-4 months before. Many large suppliers have regional offices in Dubai or Riyadh with fixed term structures. Ask what flexibility exists locally.
- **Pharmacy:** many products have regulated prices, so negotiations focus on bonus goods ("buy 10 get 2"), rebates, payment terms and returns of near-expiry stock. Value bonus goods at cost: 10 + 2 = 16.7% effective discount.
- **Electronics:** price protection (credit if the supplier cuts price while you hold stock), stock rotation rights, launch allocations, demo units and marketing funds matter more than invoice discount.
- **Fashion:** buy-side negotiation on FOB price, MOQ per style/colour, lead time, markdown support (supplier funds part of clearance), returns of unsold stock.
- **DIY:** volume rebates, consignment for slow-moving long tail, delivery to store vs DC (logistics allowance).

## 5. Common mistakes

1. Arriving without a fact base, so the meeting runs on the supplier's numbers.
2. Negotiating one item at a time: you concede each point separately and lose the package view.
3. Not knowing your walk-away.
4. Giving concessions for free ("ok, we'll add the display") hoping for goodwill.
5. Agreeing terms without a written definition (e.g. "fill rate" by lines or units? "growth" vs which base?).
6. Sharing another supplier's terms: a breach of confidentiality and competition law.

## 6. Claude prompt

```
Act as my negotiation coach. I uploaded a supplier fact base [their sales,
growth vs category and market, front and net-net margin, fill rate, promo
share and ROI, terms]. Write: (1) a one-line story, (2) the supplier's likely
goals and BATNA, (3) objectives table (open / MDO / walk-away) for price,
invoice discount, rebates, payment terms, service, promo funding, (4) a
give-get table with SAR value to each side (show calculations), (5) a meeting
plan with an opening statement and concession steps, (6) 10 questions to ask.
No other suppliers' confidential data.
```

Skill: [`skills/negotiation-prep/SKILL.md`](skills/negotiation-prep/SKILL.md).

## 7. Open data practice

Use Dunnhumby "The Complete Journey" (https://www.dunnhumby.com/source-files/): pick a manufacturer ID, compute its sales, growth across the two years, share of category, promo share (coupon/discount fields) and households reached vs category. That gives you a realistic fact base. Add synthetic cost and terms to practise the give-get table.
