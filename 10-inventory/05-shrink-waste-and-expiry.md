# Shrink, Waste and Expiry | الفاقد والتلف وانتهاء الصلاحية

> **ملخص بالعربي:** الفاقد (Shrink) هو الفرق بين المخزون الدفتري والمخزون الفعلي. ينقسم إلى فاقد معروف (تلف، انتهاء صلاحية، كسر، مسجل في النظام) وفاقد غير معروف (سرقة، أخطاء استلام وإدخال). احسبه كنسبة من المبيعات بالتكلفة. في المنتجات الطازجة، القرار اليومي هو: هل أخفض السعر أم أترك المنتج يتلف؟ احسب الربح في كل خيار، فغالبًا خصم متوسط أفضل من التلف ومن الخصم الكبير. طبّق مبدأ "ما ينتهي أولًا يخرج أولًا" (FEFO)، وضع حدًا أدنى للصلاحية المتبقية عند الاستلام، ولا تجعل أيام التغطية أطول من الصلاحية القابلة للبيع.

## 1. Definitions and formulas

| Measure | Formula | Note |
|---|---|---|
| Total shrink (at cost) | Book stock − physical count + recorded known losses since last count | Book stock already deducts recorded write-offs. Add them back to see the total |
| Unknown shrink | Book stock − physical count | Theft, receiving errors, mis-scans, unrecorded damage |
| Known shrink | Recorded waste + damage + expiry + quality write-offs | From write-off transactions |
| Shrink % | Shrink at cost ÷ net sales | Some retailers divide by sales at cost or at retail. State which |
| Waste % (fresh) | Waste at cost ÷ (sales at cost + waste at cost) | Share of what was bought that was thrown away |
| Markdown % | (Regular price − sold price) × units ÷ sales at regular price | Markdown is a margin cost, not shrink, but replaces waste |
| Expiry risk ratio | On hand ÷ (daily sales × days to expiry) | > 1 means some units will expire if nothing changes |

## 2. Worked example: shrink at category level (synthetic quarter)

Dairy, one quarter:
- Net sales 2,000,000 SAR.
- Book stock at count date 180,000 SAR at cost; physical count 171,500.
- Recorded write-offs in the quarter (expiry, damage, quality) 24,000 at cost.

| Item | SAR at cost | % of net sales |
|---|---|---|
| Unknown shrink | 180,000 − 171,500 = 8,500 | 0.43% |
| Known shrink | 24,000 | 1.20% |
| **Total shrink** | **32,500** | **1.63%** |

**Reading:**
- In dairy, known shrink (mostly expiry) dominates. The levers are ordering, shelf life at receipt and markdown, not security.
- In health and beauty or electronics, unknown shrink dominates: theft-prone small high-value items such as razor blades, fragrances, phone accessories and power tools.
- At a 25% gross margin, 32,500 SAR of shrink needs 130,000 SAR of extra sales just to pay for it (32,500 ÷ 0.25).

Indicative waste ranges (they vary a lot by operator, format and climate; use your own trend):

| Category | Waste % |
|---|---|
| Ambient grocery | < 0.5% |
| Dairy | 1-3% |
| Bakery | 3-8% |
| Fruit and vegetables | 4-10% |

## 3. Markdown or waste? (synthetic)

24 yogurt cups expire in 2 days:
- Shelf price 4.60 incl. VAT, so net 4.00. Cost 2.80.
- Expected sales in 2 days: 10 at full price, 20 at 30% off, all 24 at 50% off.

| Option | Net price | Sold | Waste | GP |
|---|---|---|---|---|
| No markdown | 4.00 | 10 | 14 | 10 × 1.20 − 14 × 2.80 = **−27.2** |
| 30% off | 2.80 | 20 | 4 | 20 × 0 − 4 × 2.80 = **−11.2** |
| 50% off | 2.00 | 24 | 0 | 24 × (−0.80) = **−19.2** |

30% off loses least. Deeper is not better: the 50% markdown gives margin away on units that would have sold at 30%.

**Rules of thumb for a markdown ladder** (set them from your own test data):
- Days to expiry 3 → 20-25% off.
- Days to expiry 2 → 30-40% off.
- Last day → 50% off, or donation.
- Check the effect on full-price sales: if regular customers learn to wait for the markdown time, mark down later in the day or in a separate "near expiry" bay.

```python
from inventory_tools import markdown_options
markdown_options(24, 2, net_price=4.0, cost=2.8,
                 options=[(0, 10), (0.3, 20), (0.5, 24)])
# GP: -27.2, -11.2, -19.2
```

Excel:

| | A (Discount) | B (Expected sold) | C (Net price) | D (Waste) | E (GP) |
|---|---|---|---|---|---|
| 2 | 0% | 10 | `=$H$2*(1-A2)` | `=$H$1-MIN(B2,$H$1)` | `=MIN(B2,$H$1)*(C2-$H$3)-D2*$H$3` |

Put units in H1, the regular net price in H2 and cost in H3. Pick the option with `=INDEX(A2:A4, MATCH(MAX(E2:E4), E2:E4, 0))`.

## 4. Expiry risk at lot level (FEFO)

A store has 3 lots of laban: 60 units expiring in 3 days, 90 in 7 days, 120 in 14 days. Assume sales are taken earliest-expiry first (FEFO).

| Daily sales | Lot 1 (3 d) waste | Lot 2 (7 d) waste | Lot 3 (14 d) waste | Total |
|---|---|---|---|---|
| 22 units/day | 0 | 0 | 0 | 0 |
| 15 units/day | 60 − 45 = 15 | 90 − 60 = 30 | 120 − 105 = 15 | **60** |

At 15/day, mark down lot 1 now, move part of lot 2 to a faster store, and cut the next order.

```python
from inventory_tools import fefo_waste, expiry_risk
fefo_waste([(60, 3), (90, 7), (120, 14)], daily_sales=15)   # waste 15, 30, 15
expiry_risk(on_hand=180, daily_sales=22, days_to_expiry=6)    # (48 units at risk, ratio 1.36)
```

The single-lot shortcut `expiry_risk` assumes all stock has the same date. Use the lot version when you have lot data (pharmacy, dairy DCs).

SQL (generic lot table; adjust names):

```sql
-- stock_lots(store_id, sku, lot_id, units, expiry_date); rates(store_id, sku, daily_sales)
WITH l AS (
  SELECT s.*, r.daily_sales,
         julianday(s.expiry_date) - julianday('2026-12-08') AS days_left,
         SUM(units) OVER (PARTITION BY s.store_id, s.sku ORDER BY s.expiry_date
                          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cum_units
  FROM stock_lots s JOIN rates r USING (store_id, sku))
SELECT store_id, sku, lot_id, units, days_left,
       MAX(0, cum_units - daily_sales * days_left) AS min_cum_expired_by_date
FROM l ORDER BY min_cum_expired_by_date DESC;
```

`min_cum_expired_by_date` = units that will have expired by that lot's date at minimum (stock expiring by then minus everything that can be sold by then). On the example it returns 15, 45, 60, the same cumulative waste as FEFO. Use the Python function for exact per-lot waste.

## 5. Receiving and cover rules for short shelf life

Example: yogurt, total shelf life 21 days.

| Step | Days |
|---|---|
| Minimum remaining life at DC receipt (rule: ≥ 75%) | 16 |
| Days held at DC (max) | −3 |
| Transport to store | −1 |
| Remaining at store receipt | 12 |
| Consumer needs at home (buffer) | −3 |
| **Sellable window in store** | **9** |

Store cover (order cycle + safety stock + presentation stock) must stay below 9 days. At 22 units/day that is ≤ 198 units on hand. If the planogram holds 300, the shelf is too big for this item: it creates waste. Reduce facings or depth.

Put the minimum remaining shelf life in the supplier agreement, with a right to reject or return. Many GCC retailers also agree "near-expiry return" terms with suppliers for slow movers ([`../11-purchasing/`](../11-purchasing/)).

## 6. Shrink reduction levers

| Source | Lever |
|---|---|
| Expiry (fresh, dairy, pharmacy) | Order on forecast, not on fixed min/max; FEFO checks daily; markdown ladder; shelf-life receiving rule; smaller case packs |
| Damage | Shelf-ready packaging, handling standards, damage claims with supplier (contract clause) |
| Theft | Security tags, locked display, keep only display units on shelf (electronics, fragrances), CCTV at high-risk bays; analyse unknown shrink by SKU after each count |
| Admin errors | Scan-based receiving, blind counts, price/barcode audits, fix pack-size mismatches in master data |
| Supplier short deliveries | Count at receipt for DSD suppliers; invoice matched to scan |

## 7. Across formats (KSA context)

- **Grocery:** heat in summer shortens produce life and raises cold-chain risk. Ramadan bakery and sambousa pastry peaks need hour-by-hour baking plans; after Eid, demand drops sharply, so cut orders 3-5 days before.
- **Pharmacy:** expiry is critical, and selling expired medicine is a regulatory breach. Remove items 1-3 months before expiry depending on policy; agree returns with distributors; FEFO by lot is mandatory.
- **Electronics:** "expiry" = obsolescence. Phones and TVs lose value with each new model. Track aged stock > 90/180 days and provision or clear before the next launch season and before White Friday, when competitors cut prices.
- **Fashion:** seasonal "expiry". Plan markdown cadence by weeks of season left and sell-through vs plan (e.g. ≥ 60% sell-through by mid-season, or start markdowns).
- **DIY:** damage (broken tiles, dented paint cans), tinted-paint errors, theft of power tools and hand tools. Use locked display and serialized stock.

## 8. Common mistakes

1. Reporting shrink at retail value against sales at cost (or the other way round), which makes it look 25-35% bigger or smaller.
2. Writing off waste without a reason code, so you can't separate expiry, damage and quality.
3. Over-ranging fresh SKUs in low-volume stores: each slow SKU wastes its presentation stock every shelf life.
4. Markdown so deep it trains customers to wait.
5. Counting only once a year. Count high-shrink SKUs monthly.

## 9. Claude prompt

```
I uploaded [count_results: sku, store_id, book_qty, counted_qty, unit_cost],
[write_offs: sku, store_id, date, qty, reason, unit_cost] and [sales: sku,
store_id, net_sales] for one quarter. Compute unknown, known and total shrink
at cost and as % of net sales by category and store; rank the top 20 SKUs by
shrink value with the main reason; for fresh SKUs compute waste % and expiry
risk with lots [stock_lots] using FEFO and daily sales; recommend levers per
SKU group (ordering, markdown, receiving rule, security, master data). Show
formulas.
```

## Open data case

There is no good public shrink dataset. Build a synthetic one: take daily item sales from M5 or Rossmann, simulate deliveries with a fixed order-up-to policy and a 7-day shelf life, then compare waste and OOS at three order-up-to levels. You will see the trade-off between waste and availability. Label all results synthetic.
