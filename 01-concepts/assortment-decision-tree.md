# Assortment Decision Tree: Add or Delist an SKU | شجرة قرار إضافة أو حذف صنف

> **ملخص بالعربي:** شجرة قرار عملية من أسئلة نعم/لا لتقرر هل تضيف صنفًا جديدًا أو تحذف صنفًا قائمًا. للإضافة: هل يسد فجوة حقيقية في احتياج العميل؟ هل هامشه مقبول؟ هل توقع مبيعاته لكل رف أعلى من أضعف صنف سيخرج؟ هل المورد يدعم الإطلاق؟ وللحذف: هل هو ضعيف في معدل البيع والربح معًا؟ هل الطلب عليه قابل للتحويل؟ هل هو صنف إلزامي أو موسمي أو جديد؟ الملف فيه الشجرة، معادلة Excel واحدة تطبقها، ودالة Python، وأمثلة من صيدلية، إلكترونيات، أزياء، وأدوات بناء.

---

## 1. ADD a new SKU

```
New SKU proposal
│
├─ Q1. Does it fill a gap in the consumer decision tree (new need, size, price point, claim)?
│     ├─ No → Q1b. Is it clearly better than an existing SKU at the same price (quality, margin, terms)?
│     │        ├─ No  → REJECT (duplication)
│     │        └─ Yes → treat as a REPLACEMENT: add only if the weaker SKU leaves
│     └─ Yes ↓
├─ Q2. Is the forecast ROS ≥ the median ROS of its sub-category? (supplier data, market data, similar launches)
│     ├─ No  → Q2b. Is it strategic (PL, image, exclusive, regulatory)? No → REJECT; Yes ↓
│     └─ Yes ↓
├─ Q3. Is the margin % ≥ sub-category average − 3 pts (after all supplier support)?
│     ├─ No  → NEGOTIATE (cost, listing support, promo funding) → re-test Q3
│     └─ Yes ↓
├─ Q4. Is there space? Which SKU gives up facings? Is the new SKU's forecast GP per facing > the outgoing SKU's GP per facing?
│     ├─ No  → REJECT or wait for the next range review
│     └─ Yes ↓
├─ Q5. Can the supplier deliver (lead time, MOQ, fill rate ≥ 95%, SFDA/SASO registration done)?
│     ├─ No  → HOLD until fixed
│     └─ Yes ↓
└─ LIST with a trial contract: targets at 4 / 8 / 12 weeks (see 07-data-analysis-and-kpis)
```

### Listing checklist (attach to the decision)

| Item | Target / evidence |
|---|---|
| CDT gap described in one line | e.g. "No fragrance-free baby wash below 25 SAR" |
| Forecast units/store/week | With source (supplier test markets, market data, analogue SKU) |
| Margin % after support | vs sub-category average |
| Listing support | Launch promo funding, sampling, retail media, listing fee |
| Outgoing SKU | Named, with its current GP per facing |
| Success targets | 4w: distribution ≥ 95% and ROS ≥ 50% of forecast; 8w: ROS ≥ 75%; 12w: ROS ≥ 90% and repeat rate ≥ category median |
| Exit terms | Supplier takes back unsold stock / markdown funding if targets missed |

---

## 2. DELIST an existing SKU

```
Delist candidate (bottom 15% on rationalization score)
│
├─ Q1. Is it must-stock (KVI, PL entry, regulatory/essential item, contractual)?
│     └─ Yes → KEEP; fix instead (price, facings, supply)
├─ Q2. Has it been on sale < 12 weeks, or is it a seasonal item out of season?
│     └─ Yes → KEEP; judge at the right time
├─ Q3. Was its performance hit by a fixable cause (stock-outs, wrong shelf location, price above ladder, no facings in some stores)?
│     └─ Yes → FIX for 8 weeks, then re-score
├─ Q4. Is transferable demand high (≥ break-even transferability)?
│     ├─ No (unique attribute, high exclusive buyers) → KEEP, but reduce facings to minimum
│     └─ Yes ↓
├─ Q5. Does it serve a key shopper segment (e.g. a nationality group, high-value loyalty segment)?
│     └─ Yes → check that segment's basket value; KEEP if basket margin at risk > item GP
└─ DELIST: agree exit terms with supplier; plan run-down (no new orders, markdown after X weeks); move space to winners
```

### Break-even transferability

`Break-even transfer % = (Lost GP − Inventory saving − Space gain) / (Sales × Receiving margin %)`

(Full worked example in [`assortment-and-sku-rationalization.md`](assortment-and-sku-rationalization.md).)

---

## 3. Worked examples (synthetic) across retail types

| Case | Type | Data | Decision path | Decision |
|---|---|---|---|---|
| Fragrance-free baby wash 300 ml, 22.95 SAR | Pharmacy | CDT gap (no fragrance-free < 25 SAR); forecast ROS 3.1 vs median 2.6; margin 33% vs avg 31% | Q1 yes → Q2 yes → Q3 yes → Q4: replaces a scented SKU with GP/facing 18 vs forecast 26 → Q5 SFDA listed | **LIST**, 12-week trial |
| Third 400 ml anti-dandruff shampoo from a new brand | Grocery | No CDT gap; same price as two others | Q1 no → Q1b: margin +4 pts, but no quality edge | **REJECT** (or replacement only) |
| 4K TV model, previous year | Electronics | Successor launches in 5 weeks; ROS falling 12%/week | Delist path: not must-stock; transfer to successor high | **DELIST**: run down stock, bundle with soundbar to clear |
| Men's linen shirt, colour "olive" | Fashion | Sell-through 22% at week 6 vs 45% plan | Not fixable by price ladder alone | **MARKDOWN** now, don't re-buy colour; keep style in white/blue |
| 2.5" galvanized screws, box of 500 | DIY | Low ROS but 68% exclusive buyers (trade customers) | Q4 no (low transfer) | **KEEP**, 1 facing, plus online/special order |
| Imported pickles from a specific country | Grocery | Bottom 10% overall, but basket value of its buyers 2.3× average in 6 stores | Q5 yes | **KEEP in those 6 store clusters**, delist elsewhere |

---

## 4. Excel: one-cell decision formula

Columns: `B MustStock(0/1) | C WeeksOnSale | D Seasonal_OffSeason(0/1) | E FixableIssue(0/1) | F Transfer% | G BreakEvenTransfer% | H KeySegment(0/1) | I SegmentBasketRisk | J ItemGP`

```
=IF(B2=1,"KEEP - must stock",
 IF(OR(C2<12,D2=1),"KEEP - judge later",
 IF(E2=1,"FIX 8 weeks",
 IF(F2<G2,"KEEP - min facings",
 IF(AND(H2=1,I2>J2),"KEEP - key segment",
 "DELIST")))))
```

Add-decision formula, columns: `L CDTGap(0/1) | M BetterThanExisting(0/1) | N ForecastROS | O MedianROS | P Strategic(0/1) | Q Margin% | R SubcatMargin% | S NewGPperFacing | T OutgoingGPperFacing | U SupplyOK(0/1)`

```
=IF(AND(L2=0,M2=0),"REJECT - duplicate",
 IF(AND(N2<O2,P2=0),"REJECT - low forecast",
 IF(Q2<R2-0.03,"NEGOTIATE",
 IF(S2<=T2,"REJECT - space",
 IF(U2=0,"HOLD - supply",
 IF(L2=0,"LIST as replacement","LIST - trial 12w"))))))
```

## 5. Python

```python
def delist_decision(must_stock, weeks_on_sale, seasonal_off, fixable, transfer,
                    breakeven_transfer, key_segment=False, segment_risk=0, item_gp=0):
    if must_stock:            return "KEEP - must stock"
    if weeks_on_sale < 12 or seasonal_off: return "KEEP - judge later"
    if fixable:               return "FIX 8 weeks"
    if transfer < breakeven_transfer:      return "KEEP - min facings"
    if key_segment and segment_risk > item_gp: return "KEEP - key segment"
    return "DELIST"

def add_decision(cdt_gap, better, f_ros, median_ros, strategic, margin, subcat_margin,
                 gp_facing_new, gp_facing_out, supply_ok):
    if not cdt_gap and not better:           return "REJECT - duplicate"
    if f_ros < median_ros and not strategic: return "REJECT - low forecast"
    if margin < subcat_margin - 0.03:        return "NEGOTIATE"
    if gp_facing_new <= gp_facing_out:       return "REJECT - space"
    if not supply_ok:                        return "HOLD - supply"
    return "LIST - trial 12w" if cdt_gap else "LIST as replacement"

print(add_decision(True, False, 3.1, 2.6, False, 0.33, 0.31, 26, 18, True))   # LIST - trial 12w
print(delist_decision(False, 40, False, False, 0.35, 0.61))                     # KEEP - min facings
```

## 6. Common mistakes

- Listing because the supplier pays a listing fee, with no CDT gap. The fee is spent once; the duplication cost stays.
- No outgoing SKU named: the shelf gets squeezed and everything loses facings.
- Judging new items at week 3, or never judging them.
- Delisting without a run-down plan: stock is stuck in DC and stores, then written off.

## 7. Claude-ready prompt

```
Role: assortment committee secretary.
Input: (a) listing proposals [sku, cdt_gap_description, forecast_ros,
margin_pct, support, outgoing_sku, supply_ok]; (b) delist candidates
[sku, must_stock, weeks_on_sale, seasonal_off, fixable_issue,
transfer_pct, sales_month, gp_month, inventory_cost, space_gain,
receiving_margin].
Apply the add and delist decision trees exactly (thresholds: ROS vs
sub-category median, margin >= avg - 3 pts, GP per facing comparison,
break-even transfer = (GP lost - inventory saving - space gain) /
(sales x receiving margin)). Output one decision table per list with the
path taken (e.g. Q1 yes > Q2 yes > Q3 no > NEGOTIATE) and the next action
with owner. End with net SKU change and estimated monthly GP effect.
```

## 8. Practice questions

1. A new SKU fills a CDT gap but its margin is 6 points below average. Path? → NEGOTIATE cost/support; list only if margin gap closes to ≤ 3 points or it is strategic.
2. A delist candidate had 4 weeks of stock-outs in the last 13. Path? → FIX first (Q3), re-score after 8 clean weeks.
3. Why compare GP per facing, not total GP, when adding? → Space is the constraint; the new item must earn more per facing than what it replaces.
