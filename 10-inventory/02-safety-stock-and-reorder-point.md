# Safety Stock, Reorder Point and Order Quantity | مخزون الأمان ونقطة إعادة الطلب وكمية الطلب

> **ملخص بالعربي:** مخزون الأمان يحمي من شيئين: تذبذب الطلب، وتأخر المورد. المعادلة الكاملة: مخزون الأمان = z × الجذر التربيعي لـ (مدة التوريد × تباين الطلب اليومي + مربع الطلب اليومي × تباين مدة التوريد). نقطة إعادة الطلب = الطلب خلال مدة التوريد + مخزون الأمان. في المراجعة الدورية (طلب كل أسبوع مثلًا) نستخدم "المستوى المستهدف" = الطلب خلال (فترة المراجعة + مدة التوريد) + مخزون الأمان. مثال: طلب 120 وحدة/يوم، توريد 5 أيام ± يوم، خدمة 95% → مخزون أمان 236 ونقطة طلب 836. أكبر مصدر للمخزون الزائد غالبًا هو تأخر المورد وليس تذبذب الطلب.

## 1. Concept

Two policies:

- **Continuous review (s, Q):** when stock position ≤ reorder point s, order Q. Used by systems that check stock daily.
- **Periodic review (R, S):** every R days, order up to level S. Most store replenishment works this way (fixed delivery days).

**Stock position** = on hand + on order − backorders/committed. Always order on position, not on hand.

Safety stock (SS) covers uncertainty over the **exposure period**:
- (s, Q): lead time L
- (R, S): R + L

```
σ_exposure = √( E · σd²  +  d² · σL² )        E = L  or  R + L (days)
SS         = z × σ_exposure
ROP        = d × L + SS
OUT (S)    = d × (R + L) + SS
```

- d: mean daily demand. σd: SD of daily demand.
- L: mean lead time in days. σL: SD of lead time in days.
- z = NORM.S.INV(cycle service level).

The formula assumes roughly normal, independent daily demand. It works for A/B items with decent volume. For slow movers use Poisson or empirical methods (section 7).

## 2. Worked example: rice 5 kg at a DC (synthetic)

Inputs:
- d = 120 units/day, σd = 35
- Supplier lead time L = 5 days, σL = 1 day
- Target cycle service 95% (z = 1.645)
- Weekly orders: R = 7

| Step | Calculation | Result |
|---|---|---|
| SS ignoring lead-time variability | 1.645 × 35 × √5 = 1.645 × 78.3 | **129** |
| σ over L with LT variability | √(5 × 35² + 120² × 1²) = √(6,125 + 14,400) | 143.3 |
| SS with LT variability | 1.645 × 143.3 | **236** |
| Reorder point (s, Q) | 120 × 5 + 236 | **836** |
| σ over R+L | √(12 × 35² + 120² × 1²) = √(14,700 + 14,400) | 170.6 |
| SS periodic | 1.645 × 170.6 | 281 |
| Order-up-to level | 120 × 12 + 281 | **1,721** |

**Reading:**
- Lead-time variability of just ±1 day adds 107 units of safety stock: 83% more than demand variability alone. 14,400 of the 20,525 variance comes from the supplier.
- Fixing supplier reliability is the cheapest inventory reduction. Use this number in the supplier review ([`../11-purchasing/`](../11-purchasing/)).
- Value of the difference: 107 units × 32 SAR cost = 3,424 SAR of stock tied up permanently, for one SKU at one DC.

**Cost of service level** (same item, (s, Q), with LT variability):

| Service | 90% | 95% | 98% | 99% | 99.5% |
|---|---|---|---|---|---|
| z | 1.282 | 1.645 | 2.054 | 2.326 | 2.576 |
| SS units | 184 | 236 | 294 | 333 | 369 |

Going from 95% to 99% adds 41% safety stock. Going from 99% to 99.5% adds another 11% for half a point.

## 3. Suggested order with case pack and MOQ

Weekly review, OUT = 1,721. Stock position: on hand 640, on order 300. Case pack 24, MOQ 480.

- Need = 1,721 − 640 − 300 = 781
- Round up to cases: ⌈781 / 24⌉ = 33 cases = **792 units**
- 792 ≥ MOQ 480, so order 792.

Excel:

```
=MAX(MOQ, CEILING.MATH(MAX(0, OUT - OnHand - OnOrder + Backorders), CasePack))
```

Add `*(MAX(0,OUT-OnHand-OnOrder)>0)` around it so you don't order the MOQ when the need is zero.

## 4. EOQ: how big should Q be?

EOQ = √(2 · D · S / (c · h)):
- D: annual demand
- S: cost per order (admin, receiving, transport fixed part)
- c: unit cost
- h: annual holding rate (capital + storage + risk, typically 20-30%)

Example (a 400 g canned item, also 120 units/day): D = 120 × 365 = 43,800; S = 150 SAR; c = 8 SAR; h = 25%.
EOQ = √(2 × 43,800 × 150 / 2) = **2,563 units** ≈ 21 days of demand.

Practical limits that override EOQ:
- Pallet/truck multiples
- Supplier MOQ and price breaks
- Shelf life: never order more days than about half the remaining shelf life at receipt
- Shelf capacity in stores: case pack ≤ facings × depth − safety stock
- Ramadan and promo builds

EOQ is flat near the optimum: total cost ratio = ½ (Q/EOQ + EOQ/Q). Ordering 30% more than EOQ costs +3.5%, 30% less +6.4%. So round to the nearest pallet, preferably up.

**Price-break check:** if the supplier offers 2% off at 5,000 units, compare annual savings (2% × 8 × 43,800 = 7,008 SAR) against extra holding cost. Average stock rises from 2,563/2 to 5,000/2, i.e. 1,219 units × 8 × 25% = 2,437 SAR/yr. Order cost falls from 43,800/2,563 × 150 = 2,563 to 43,800/5,000 × 150 = 1,314 SAR/yr.
- Net gain = 7,008 + (2,563 − 1,314) − 2,437 = **5,820 SAR/yr**. Take the break, if shelf life and space allow.

## 5. Excel layout

| | A | B |
|---|---|---|
| 1 | Daily demand d | 120 |
| 2 | SD daily σd | 35 |
| 3 | Lead time L (days) | 5 |
| 4 | SD lead time σL | 1 |
| 5 | Review period R | 7 |
| 6 | Service level | 95% |
| 7 | z | `=NORM.S.INV(B6)` |
| 8 | SS (s,Q) | `=B7*SQRT(B3*B2^2+B1^2*B4^2)` |
| 9 | ROP | `=B1*B3+B8` |
| 10 | SS (R,S) | `=B7*SQRT((B3+B5)*B2^2+B1^2*B4^2)` |
| 11 | Order-up-to | `=B1*(B3+B5)+B10` |
| 12 | Days of SS | `=B8/B1` |

**Estimating inputs from history:**
- d = `AVERAGE` of daily sales (exclude OOS days, or demand is understated).
- σd = `STDEV.S` of the same.
- L and σL: from PO lines, `delivered_date − order_date` → `AVERAGE` and `STDEV.S`.
- From weekly data: σd ≈ σweek / √7 (valid only if days are independent; Thursday/Friday peaks break this, so prefer daily data).

## 6. Python and SQL

```python
from inventory_tools import safety_stock, reorder_point, order_up_to, suggested_order, eoq

ss, sigma = safety_stock(0.95, d_mean=120, d_sd=35, lt_mean=5, lt_sd=1)   # 235.7, 143.3
rop, _ = reorder_point(0.95, 120, 35, 5, 1)                              # 835.7
out, _ = order_up_to(0.95, 120, 35, 5, 1, review=7)                      # 1720.6
qty = suggested_order(out, on_hand=640, on_order=300, case_pack=24, moq=480)  # 792
q_star = eoq(43800, 150, 8, 0.25)                                        # 2563
```

Lead-time stats per supplier from the synthetic `po_lines` table (SQLite):

```sql
SELECT supplier,
       COUNT(*) AS lines,
       ROUND(AVG(julianday(delivered_date) - julianday(order_date)), 2) AS lt_mean,
       ROUND(SQRT(AVG((julianday(delivered_date) - julianday(order_date)) *
                      (julianday(delivered_date) - julianday(order_date)))
             - AVG(julianday(delivered_date) - julianday(order_date)) *
               AVG(julianday(delivered_date) - julianday(order_date))), 2) AS lt_sd,
       ROUND(AVG(julianday(delivered_date) > julianday(due_date)), 3) AS late_share
FROM po_lines
WHERE delivered_date IS NOT NULL
GROUP BY supplier
ORDER BY lt_sd DESC;
```

(Population SD; fine for many lines.) Suppliers at the top add the most safety stock: compute `120² × lt_sd²` per SKU to show the SAR value in the supplier meeting.

## 7. Slow movers and intermittent demand

For items selling < 1 unit/day per store, the normal formula breaks: it gives fractional or negative quantities.

Use Poisson: choose the smallest stock S where P(demand over R+L ≤ S) ≥ SL.

```python
from scipy.stats import poisson   # or compute cumulatively with math
lam = 0.4 * (7 + 2)               # 0.4/day over R+L = 9 days -> 3.6
S = int(poisson.ppf(0.95, lam))   # 7 units (P = 96.9%)
```

Without scipy: accumulate `exp(-lam) * lam**k / k!` until ≥ 0.95. Then cap S at the planogram minimum (presentation stock, e.g. 1 facing × depth). For CZ items presentation stock usually dominates. That is why tail SKUs tie up space and cash: see [`../01-concepts/assortment-and-sku-rationalization.md`](../01-concepts/assortment-and-sku-rationalization.md).

## 8. Across formats

| Format | L, σL typical | Note |
|---|---|---|
| Grocery ambient (local supplier) | 2-5 days, σL 0.5-1 | Store orders daily or 3×/week via DC |
| Fresh dairy/bakery | 1 day, DSD | SS limited by shelf life, use newsvendor ([`03-service-level.md`](03-service-level.md)) |
| Pharmacy | 1-3 days from distributor | Regulated items: can't substitute, so higher SL |
| Electronics (imported via Jeddah/Dammam ports) | 30-60 days, σL 7-10 | LT variability dominates; order by container; customs and Ramadan/Eid holidays extend LT |
| Fashion | One season buy, 90-150 days | No replenishment for most lines: newsvendor + in-season reallocation |
| DIY | 7-45 days | Long tail: hold at DC, ship to store on demand |

KSA calendar effects on L: Eid holidays (supplier closures 4-10 days), Ramadan shortened working hours, end-of-year port congestion, Hajj restrictions on truck movements into Makkah. Raise L for orders crossing these periods. Don't rely on the average alone.

## 9. Common mistakes

1. Using on hand instead of stock position, which double-orders when POs are open.
2. Measuring σd on sales including OOS days. Demand looks lower and more volatile.
3. Ignoring lead-time variability (the biggest component in the example).
4. One service level for all SKUs (see [`03-service-level.md`](03-service-level.md)).
5. Static parameters through Ramadan. Recompute d and σd for the event period.
6. Safety stock larger than shelf capacity: the extra sits in the backroom, increasing damage and phantom stock.
7. Confusing cycle service level with fill rate (see [`03-service-level.md`](03-service-level.md)).

## 10. Claude prompt

```
I uploaded daily sales per SKU [sku, date, units, oos_flag] and PO history
[sku, supplier, order_date, delivered_date]. Exclude OOS days. For each SKU
compute d, sigma_d, lead time mean and SD, then safety stock and reorder point
at the service level by ABC class (A 98%, B 95%, C 90%) using
SS = z*sqrt(L*sd^2 + d^2*sdL^2). Show how much SS comes from lead-time
variability in units and SAR at cost, rank suppliers by that, and flag SKUs
where SS exceeds shelf capacity [capacity column]. Show formulas.
```

## Open data case

Rossmann (daily store sales, https://www.kaggle.com/c/rossmann-store-sales) has sales in currency, not units: treat sales ÷ an assumed average price as units for practice. For each store compute d and σd by weekday, then SS at 95% with assumed L = 2, σL = 0.5. Compare stores: high-variance stores (promo-driven) need disproportionately more SS.
