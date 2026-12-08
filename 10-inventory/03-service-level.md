# Service Level: Targets, Fill Rate and the Newsvendor | مستوى الخدمة ونسبة التلبية

> **ملخص بالعربي:** هناك تعريفان مختلفان لمستوى الخدمة: (1) مستوى خدمة الدورة = احتمال ألا ينفد المخزون خلال دورة التوريد (هو الذي يدخل معادلة مخزون الأمان عبر z)، (2) نسبة التلبية = نسبة الطلب الذي تم تلبيته من الرف. 95% من الأول غالبًا تعطي أكثر من 99% من الثاني. اختر الهدف حسب دور الفئة وتصنيف ABC، وارفع الخدمة فقط ما دام الربح المحمي أكبر من تكلفة المخزون الإضافي. للمنتجات الطازجة والموسمية (الخبز، الأزياء) نستخدم نموذج "بائع الصحف": اطلب عند النسبة الحرجة = هامش الوحدة ÷ (هامش الوحدة + خسارة الوحدة غير المباعة).

## 1. Definitions

| Measure | Definition | Used for |
|---|---|---|
| **Cycle service level (CSL)** | P(no stockout in a replenishment cycle) | Setting z in safety stock |
| **Fill rate (β)** | Units supplied from stock ÷ units demanded | What the customer feels; DC → store; supplier → DC |
| **In-stock / availability** | % of SKU-store-days with stock > 0 (system) | Store KPI ([`04-stockouts-and-availability.md`](04-stockouts-and-availability.md)) |
| **On-shelf availability (OSA)** | % of SKU-store checks with product on the shelf | Customer reality, measured by audits or image recognition |
| **OTIF** | % of orders delivered on time and in full | Supplier KPI ([`../11-purchasing/`](../11-purchasing/)) |

Fill rate per cycle under normal demand:

```
Expected shortage per cycle (ESC) = σ_exposure × G(z)
G(z) = φ(z) − z × (1 − Φ(z))          (standard normal loss function)
Fill rate β = 1 − ESC / Q
```

Excel: `G = NORM.S.DIST(z,FALSE) - z*(1-NORM.S.DIST(z,TRUE))`.

## 2. Worked example: CSL vs fill rate (synthetic)

Rice 5 kg at the DC (from [`02-safety-stock-and-reorder-point.md`](02-safety-stock-and-reorder-point.md)):
- σ over lead time = 143.3
- Order quantity Q = 840 (one week), so 52.1 cycles a year
- Unit cost 32 SAR, holding 25%/yr

| CSL | SS units | ESC units/cycle | Fill rate | Units short/yr | SS holding SAR/yr |
|---|---|---|---|---|---|
| 90% | 184 | 6.78 | 99.19% | 354 | 1,469 |
| 95% | 236 | 2.99 | 99.64% | 156 | 1,885 |
| 98% | 294 | 1.05 | 99.87% | 55 | 2,354 |
| 99% | 333 | 0.49 | 99.94% | 25 | 2,666 |
| 99.5% | 369 | 0.23 | 99.97% | 12 | 2,952 |

**Is the next step worth it?** Assume each unit short costs 10 SAR of GP. That is 50% of shoppers lost at an 8 SAR unit margin (4 SAR), plus 6 SAR of other basket margin when they shop elsewhere; the inputs are synthetic.

| Step | Extra holding | Shortage avoided | GP protected | Decision |
|---|---|---|---|---|
| 90 → 95% | +416 | 198 units | 1,980 | Yes |
| 95 → 98% | +469 | 101 units | 1,010 | Yes |
| 98 → 99% | +312 | 30 units | 300 | Break-even |
| 99 → 99.5% | +286 | 13 units | 130 | No |

The optimum for this A item is 98-99% CSL. For a C item with a 2 SAR shortage cost, the same table stops at 90%.

**Order frequency matters.** With daily orders (Q = 120, σ over L = 78.3 without LT variability), a 95% CSL gives only a 98.6% fill rate. Hitting a 99% fill rate needs z = 1.77 (CSL 96.2%). Smaller, more frequent orders need a higher CSL for the same customer experience.

## 3. Setting targets

Start from role and ABC, then adjust with the economics above.

| | A | B | C |
|---|---|---|---|
| **Destination / KVI** | 98-99% | 97% | 95% |
| **Routine** | 97-98% | 95% | 92% |
| **Occasional / seasonal** | 95-97% in season | 93% | 90% |
| **Convenience** | 95% | 92% | 90% |

Raise the target for:
- Items whose absence makes shoppers leave: baby formula, diapers, rice, cooking oil, water, prescription medicines in pharmacy.
- KVIs in a price-war period.
- Ramadan staples in the 3 weeks before Ramadan.

Lower it for:
- Highly substitutable items, e.g. one of 8 near-identical pasta SKUs.
- Short shelf-life items (waste cost).
- End-of-life items.

Category roles: [`../01-concepts/category-definition-and-roles.md`](../01-concepts/category-definition-and-roles.md).

## 4. The newsvendor: one-shot or perishable buys

Use it when leftover stock loses value: bread, fresh juice, flowers, seasonal goods (Ramadan lanterns, Eid gifts, National Day flags), fashion seasons, magazines.

```
Cu = price_net − cost              (margin lost per unit short)
Co = cost − salvage                (loss per unit left over)
Critical ratio CR = Cu / (Cu + Co)
Order Q* = demand quantile at CR   = mean + z(CR) × sd   (normal)
```

**Example: Arabic bread bag (synthetic)**
- Shelf price 5.75 SAR incl. VAT, so net 5.00. Cost 3.50. Daily demand ~ Normal(200, 40).

| Case | Salvage | Cu | Co | CR | z | Order |
|---|---|---|---|---|---|---|
| Unsold bread wasted | 0 | 1.50 | 3.50 | 0.30 | −0.524 | **179** |
| Unsold sold next morning at 50% (net 2.50) | 2.50 | 1.50 | 1.00 | 0.60 | +0.253 | **210** |

With no salvage the store should plan to run out on 70% of days, because a lost sale costs less than waste. A markdown channel (evening discount, food bank deal with tax receipt, day-old shelf) raises the optimal quantity and availability at the same time. Watch for the effect on sales of full-price bread (shoppers waiting for the discount).

**Fashion example:** an Eid abaya line.
- Net price 345, cost 140, end-of-season clearance at 120 net.
- Cu = 205, Co = 20, CR = 0.91.
- Forecast Normal(1,000, 300), so buy 1,000 + 1.35 × 300 = **1,404 units**.
- A low cost and a decent clearance price justify buying deep. With clearance at 60, Co = 80, CR = 0.72 and the buy is 1,174.

Excel: `=NORM.INV(Cu/(Cu+Co), mean, sd)`.

Python:

```python
from inventory_tools import newsvendor
newsvendor(200, 40, price_net=5.0, cost=3.5, salvage=0)      # (179.0, 0.30)
newsvendor(200, 40, price_net=5.0, cost=3.5, salvage=2.5)    # (210.1, 0.60)
newsvendor(1000, 300, price_net=345, cost=140, salvage=120)  # (1404, 0.911)
```

## 5. Measuring service in SQL (synthetic schema)

```sql
-- Store in-stock % (system) and sales-weighted availability by category, last 13 weeks of 2026
WITH x AS (
  SELECT p.category, s.sku, s.store_id, s.week, s.oos_flag,
         AVG(s.units) OVER (PARTITION BY s.sku, s.store_id) AS avg_units
  FROM sales_weekly s JOIN products p USING (sku)
  WHERE s.year = 2026 AND s.week BETWEEN 8 AND 20)
SELECT category,
       ROUND(100.0 * (1 - AVG(oos_flag)), 1) AS instock_pct,
       ROUND(100.0 * (1 - SUM(oos_flag * avg_units) / SUM(avg_units)), 1) AS weighted_instock_pct
FROM x GROUP BY category;
```

Supplier fill rate by units vs lines:

```sql
SELECT supplier,
       ROUND(100.0 * SUM(MIN(qty_delivered, qty_ordered)) / SUM(qty_ordered), 1) AS fill_units_pct,
       ROUND(100.0 * AVG(qty_delivered >= qty_ordered), 1) AS fill_lines_pct
FROM po_lines GROUP BY supplier ORDER BY fill_units_pct;
```

## 6. Across formats

- **Grocery:** CSL in the system, OSA in stores. Report both; the gap is store execution.
- **Pharmacy:** a missing prescription item loses the whole script and often the customer. Target 98%+ on chronic medication; for controlled items agree buffer stock with the distributor.
- **Electronics:** high unit cost makes SS expensive. Use lower CSL in store (90-95%) with fast transfer from DC/e-commerce stock and "order in store, deliver tomorrow".
- **Fashion:** service = size availability. Track "broken size runs" (core sizes M-L missing) and the sell-through %, not CSL.
- **DIY:** customers buy projects (paint + roller + tape). One missing item loses the basket: measure "project completeness" for top baskets.

## 7. Common mistakes

1. Reporting a 95% "service level" without saying which one.
2. Same target for every SKU.
3. Service targets that ignore shelf life (a 99% CSL on fresh yogurt means waste).
4. Raising SS to fix store execution OOS. If the stock is in the backroom, more stock won't help ([`04-stockouts-and-availability.md`](04-stockouts-and-availability.md)).
5. Using cycle service as a supplier KPI. Suppliers should be measured on fill rate and OTIF.

## 8. Claude prompt

```
I uploaded per SKU: abc class, category role, daily demand mean and SD, lead
time mean and SD, order quantity, unit cost, unit net margin, substitution
rate. For CSL 90/95/98/99/99.5% compute safety stock, expected shortage per
cycle with the normal loss function, fill rate, units short per year and
holding cost (25%). Using shortage cost = margin x (1 - substitution) + basket
loss [value], pick the CSL where the next step is no longer worth it. Output a
table per SKU and a summary of current vs recommended stock value.
```

## Open data case

Dunnhumby "The Complete Journey" (https://www.dunnhumby.com/source-files/) has transactions but no stock. Use it for the demand side only: compute daily demand distribution for 20 top items, then run the CSL economics table with assumed lead times and costs (label them synthetic).
