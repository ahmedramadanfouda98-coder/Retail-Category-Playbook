# Promo ROI | العائد على العروض

> **ملخص بالعربي:** هذا الملف يجمع كل ما سبق في "قائمة أرباح وخسائر" للعرض: ربح فترة العرض بعد دعم المورد، ناقص ربح خط الأساس، ناقص انخفاض ما بعد العرض، ناقص الربح المفقود من المنتجات الأخرى، زائد الأثر الهالي، ناقص التكاليف الثابتة. النتيجة هي "صافي الربح الإضافي". العائد على العرض = صافي الربح الإضافي ÷ ما دفعه المتجر فعلًا. المثال يوضح عرضًا يبدو ناجحًا (+160% مبيعات) لكنه خاسر بدون دعم المورد، وكيف تستخدم هذه النتيجة في التفاوض.

---

## 1. Concept note

**Net incremental gross profit (NIGP)** is the decision number:

```
NIGP = Promo-period GP (incl. supplier funding & fees)
     − Baseline GP
     − Post-promo dip × regular unit margin
     − Cannibalized margin
     + Halo margin
     − Fixed promo costs not covered by supplier
```

**Retailer promo investment** = discount given on all promo units + fixed costs − supplier funding and fees.

**Promo ROI** = `NIGP / Retailer promo investment`. When investment ≤ 0 (supplier pays everything), report NIGP only; ROI is not meaningful.

Also track:

- **Incremental margin per SAR of discount** = NIGP / total discount value (helps compare promos with different funding).
- **Subsidized volume %** = baseline units / promo units: share of discounted units that would have sold at full price anyway.

---

## 2. Worked example (synthetic): orange juice 1.4 L, KSA hypermarket cluster, 1 week

**Inputs**

| Item | Value |
|---|---|
| Regular shelf price | 9.95 SAR (net 8.652) |
| Promo price | 7.95 SAR (net 6.913), −20% |
| Unit cost (ex VAT) | 5.60 |
| Regular unit margin | 3.052 |
| Promo unit margin before funding | 1.313 |
| Supplier scan funding | 1.00 SAR per unit sold on promo |
| Supplier flyer fee | 3,000 SAR |
| Retailer fixed cost (POS, labour, display build) | 800 SAR |
| Baseline units | 2,000 |
| Promo units | 5,200 |
| Post-promo dip | 600 units |
| Cannibalized margin (from `04`) | 1,890 SAR |
| Halo margin (from `04`) | 400 SAR |

**Promo P&L (retailer)**

| Line | Calculation | SAR |
|---|---|---|
| Promo-period GP incl. funding | 5,200 × (1.313 + 1.00) + 3,000 | 15,028 |
| − Baseline GP | 2,000 × 3.052 | −6,104 |
| = Gross increment | | 8,924 |
| − Post-promo dip | 600 × 3.052 | −1,831 |
| − Cannibalization | | −1,890 |
| + Halo | | +400 |
| − Fixed costs | | −800 |
| **= NIGP** | | **+4,802** |

**Investment and ROI**

| Line | SAR |
|---|---|
| Discount value: 5,200 × (8.652 − 6.913) | 9,043 |
| + Fixed costs | 800 |
| − Supplier funding (5,200 + 3,000) | −8,200 |
| **= Retailer investment** | **1,643** |
| **ROI = 4,802 / 1,643** | **2.9× (292%)** |
| Subsidized volume = 2,000 / 5,200 | 38.5% |

**Same promo without supplier funding**

| Line | SAR |
|---|---|
| Promo-period GP: 5,200 × 1.313 | 6,828 |
| − Baseline, dip, cannibalization, fixed; + halo | −6,104 − 1,831 − 1,890 − 800 + 400 |
| **NIGP** | **−3,398** |
| Investment | 9,843 |
| ROI | −35% |

**Reading:** a +160% uplift promo destroys 3,398 SAR of retailer margin on its own; it only pays because the supplier funds 8,200 SAR. In negotiation (see [`../11-purchasing/`](../11-purchasing/)) the minimum funding to break even for the retailer is the funding that makes NIGP = 0: `8,200 − 4,802 = 3,398 SAR` total, i.e. ~0.65 SAR/unit if no flyer fee is paid.

### Supplier's view (why suppliers push back)

Supplier margin per unit (synthetic): 1.80 SAR. Supplier's incremental units = 3,200 − 600 dip = 2,600 (other-brand losses are the supplier's gain; own-brand size switching would not be).

`Supplier gain = 2,600 × 1.80 − 8,200 = −3,520 SAR`

The supplier also loses money on this week unless the promo grows long-term share or listing. This is why a joint promo review with the supplier (JBP, `../12-marketing-and-trade-marketing/`) should redesign the mechanic (e.g. 2 for 15.00 instead of a 20% TPR), not only argue about funding.

---

## 3. Go / no-go rules (example policy)

| Condition | Decision |
|---|---|
| NIGP > 0 and ROI ≥ 1.0 | Repeat; consider scaling |
| NIGP > 0 and ROI < 1.0 | Repeat only if strategic (KVI traffic, PL launch); redesign depth |
| NIGP < 0, traffic KVI, basket data shows new trips | Keep on a limited frequency; get more funding |
| NIGP < 0, not a KVI | Stop or redesign mechanic |
| Subsidized volume > 60% | Too much discount to loyal buyers; switch to targeted (loyalty/coupon) |
| Stock-out during promo | Result unreliable; fix forecasting, rerun |

---

## 4. Excel template: promo evaluation sheet

**Sheet `Promo_PnL`** (inputs B2:B16, outputs B18:B30):

| Row | Label | Formula / input |
|---|---|---|
| 2 | Regular shelf price | 9.95 |
| 3 | Promo shelf price | 7.95 |
| 4 | VAT | 15% |
| 5 | Unit cost | 5.60 |
| 6 | Scan funding / unit | 1.00 |
| 7 | Fixed supplier fee | 3000 |
| 8 | Retailer fixed cost | 800 |
| 9 | Baseline units | 2000 |
| 10 | Promo units | 5200 |
| 11 | Post-promo dip units | 600 |
| 12 | Cannibalized margin | 1890 |
| 13 | Halo margin | 400 |
| 18 | Net regular price | `=B2/(1+B4)` |
| 19 | Net promo price | `=B3/(1+B4)` |
| 20 | Regular unit margin | `=B18-B5` |
| 21 | Promo unit margin incl. funding | `=B19-B5+B6` |
| 22 | Promo-period GP | `=B10*B21+B7` |
| 23 | Baseline GP | `=B9*B20` |
| 24 | NIGP | `=B22-B23-B11*B20-B12+B13-B8` |
| 25 | Discount value | `=B10*(B18-B19)` |
| 26 | Retailer investment | `=B25+B8-B10*B6-B7` |
| 27 | ROI | `=IF(B26>0,B24/B26,"n/a: fully funded")` |
| 28 | Uplift % | `=B10/B9-1` |
| 29 | Subsidized volume % | `=B9/B10` |
| 30 | Break-even total funding | `=B10*B6+B7-B24` |

**Sheet `Promo_Log`** (one row per event, for portfolio review): Promo ID, week, SKU, mechanic, depth, uplift %, NIGP, ROI, decision. Pivot: average ROI by mechanic and by depth band; count of negative-NIGP promos by supplier.

---

## 5. Python: promo P&L function + portfolio view

```python
import pandas as pd

def promo_pnl(reg, promo, cost, base_units, promo_units, dip_units=0,
              cannibal_margin=0, halo_margin=0, scan_funding=0, fixed_fee=0,
              fixed_cost=0, vat=0.15):
    net_reg, net_promo = reg / (1 + vat), promo / (1 + vat)
    m_reg = net_reg - cost
    m_promo = net_promo - cost + scan_funding
    promo_gp = promo_units * m_promo + fixed_fee
    nigp = (promo_gp - base_units * m_reg - dip_units * m_reg
            - cannibal_margin + halo_margin - fixed_cost)
    discount = promo_units * (net_reg - net_promo)
    investment = discount + fixed_cost - promo_units * scan_funding - fixed_fee
    return {
        "uplift_pct": round((promo_units / base_units - 1) * 100, 1),
        "nigp": round(nigp),
        "investment": round(investment),
        "roi": round(nigp / investment, 2) if investment > 0 else None,
        "subsidized_pct": round(base_units / promo_units * 100, 1),
        "breakeven_funding_total": round(promo_units * scan_funding + fixed_fee - nigp),
    }

oj = dict(reg=9.95, promo=7.95, cost=5.60, base_units=2000, promo_units=5200,
          dip_units=600, cannibal_margin=1890, halo_margin=400, fixed_cost=800)
print(promo_pnl(**oj, scan_funding=1.00, fixed_fee=3000))   # nigp 4802, roi 2.92
print(promo_pnl(**oj))                                       # nigp -3398, roi -0.35

# Portfolio: one row per event -> pivot by mechanic
events = pd.DataFrame([
    {"promo_id": "P1", "mechanic": "TPR 20%", **promo_pnl(**oj, scan_funding=1.0, fixed_fee=3000)},
    {"promo_id": "P2", "mechanic": "TPR 20%", **promo_pnl(**oj)},
    {"promo_id": "P3", "mechanic": "2 for 15", **promo_pnl(9.95, 7.50, 5.60, 2000, 4300, 450, 1400, 350,
                                                         scan_funding=0.8, fixed_cost=800)},
])
print(events.groupby("mechanic")[["nigp"]].agg(["count", "sum", "mean"]))
```

### SQL: promo log summary by supplier

```sql
-- promo_log(promo_id, supplier, mechanic, depth, nigp, investment)
SELECT supplier,
       COUNT(*)                                         AS promos,
       SUM(nigp)                                        AS total_nigp,
       SUM(CASE WHEN nigp < 0 THEN 1 ELSE 0 END)        AS loss_making,
       SUM(nigp) / NULLIF(SUM(CASE WHEN investment > 0 THEN investment END), 0) AS portfolio_roi
FROM promo_log
GROUP BY supplier
ORDER BY total_nigp ASC;     -- worst suppliers first: agenda for the next negotiation
```

---

## 6. Open-data case study: promo ROI ranking on Dunnhumby

1. Use the promo events built in [`04-cannibalization-and-halo.md`](04-cannibalization-and-halo.md) (display/mailer + ≥ 15% below median price).
2. Dunnhumby has no cost data. Assume a **synthetic** unit cost = 70% of the 8-week median shelf price (state this assumption in the write-up).
3. For each event compute baseline (8-week clean median), dip (2 weeks), cannibalization (rest of commodity), and NIGP with `promo_pnl()` (no funding, no VAT: set `vat=0`).
4. Rank events by NIGP; compare mechanic proxies: display only, mailer only, both.
5. Expected pattern: "display + mailer" gives the highest uplift but not always the highest NIGP; deep discounts on high-share national brands often show negative NIGP once cannibalization is counted.

Chart guidance: waterfall chart for one event (promo GP → baseline → dip → cannibalization → halo → fixed → NIGP); scatter of depth (x) vs NIGP (y), coloured by mechanic.

## 7. Common mistakes

- Calling a promo successful because sales rose.
- Leaving out the subsidized baseline (selling at a discount to people who would have paid full price).
- Counting supplier funding as "free money": it often comes out of the annual terms budget anyway.
- Evaluating only the promo week; dip and cannibalization show up in the following weeks.
- No post-evaluation log; the same loss-making promo is repeated every year.

## 8. Claude-ready prompt

```
Role: promo ROI analyst for a GCC retailer. VAT 15% included in shelf prices.
Input: promo events table [promo_id, sku, supplier, mechanic, regular_price,
promo_price, unit_cost, baseline_units, promo_units, dip_units,
cannibalized_margin, halo_margin, scan_funding_per_unit, fixed_fee,
retailer_fixed_cost].
Tasks:
1. For each event: net prices, NIGP, retailer investment, ROI (n/a if
   investment <= 0), subsidized volume %, break-even funding.
2. Apply rules: repeat (NIGP>0, ROI>=1), redesign (NIGP>0, ROI<1),
   stop (NIGP<0 and not a KVI), targeted (subsidized >60%).
3. Summaries by mechanic, depth band, supplier.
4. Top 3 negotiation asks per supplier with loss-making events.
Output: event table, summary tables, a waterfall description for the best
and worst event, and 5 bullet recommendations. Show formulas.
```

## 9. Practice questions

1. Promo GP 12,000 incl. funding; baseline GP 7,000; dip 1,000; cannibalization 1,500; halo 300; fixed 500. NIGP? → 2,300 SAR.
2. Investment 2,000, NIGP 2,300. ROI? → 1.15×. Repeat.
3. Baseline 3,000, promo units 4,000. Subsidized volume? → 75%: most of the discount went to shoppers who would have bought anyway. Consider a targeted mechanic.
4. Why should break-even funding be part of your negotiation prep? → It gives a fact-based minimum ask instead of a generic "more support".
