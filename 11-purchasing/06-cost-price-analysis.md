# Cost Price Analysis | تحليل سعر التكلفة

> **ملخص بالعربي:** عندما يطلب المورد رفع السعر، لا تقبل الرقم كما هو. افهم هيكل التكلفة (مواد خام، تغليف، تصنيع، شحن، هامش)، وطبّق تغير كل مؤشر على حصته: الزيادة المبررة = مجموع (حصة البند × نسبة تغير مؤشره). مثال: طلب المورد +8% والزيادة المبررة 5.6% فقط. اتفق على توقيت التطبيق بعد بيع المخزون القديم، وعلى بند تخفيض عند نزول المؤشرات. للاستيراد احسب تكلفة الوصول: سعر المصنع × سعر الصرف + الشحن + التأمين + الجمارك على قيمة CIF + التخليص + النقل الداخلي. ضريبة القيمة المضافة على الاستيراد قابلة للاسترداد وليست تكلفة.

## 1. Should-cost model

Build an estimate of what the product should cost from its components. You don't need the supplier's exact numbers; a reasonable model is enough to judge a request.

Typical cost structures (synthetic, % of supplier selling price):

| Product | Main raw material | Packaging | Conversion (energy, labour) | Logistics | Overheads + margin |
|---|---|---|---|---|---|
| Sunflower oil 1.5 L | 62% (crude oil) | 12% (PET) | 10% | 6% | 10% |
| Juice 1 L carton | 38% (concentrate, sugar) | 24% (carton) | 15% | 8% | 15% |
| Rice 5 kg (imported) | 70% | 5% | 5% | 10% (sea freight) | 10% |
| Shampoo 400 ml | 15% | 20% | 10% | 5% | 50% (brand, marketing) |
| Diapers | 45% (pulp, SAP, nonwoven) | 8% | 17% | 10% | 20% |

Commodity-heavy items (oil, rice, sugar) have cost-driven prices; brand-heavy items (shampoo, fragrances) have room in the "overheads + margin" block. Cost increase claims on brand-heavy items deserve the hardest questions.

**Private label should-cost example: juice 1 L (synthetic, SAR per unit)**

| Component | SAR |
|---|---|
| Concentrate | 1.10 |
| Sugar | 0.18 |
| Water treatment | 0.05 |
| Carton | 0.62 |
| Conversion | 0.45 |
| Freight to DC | 0.20 |
| **Cost** | **2.60** |
| Supplier margin 12% on cost | 0.31 |
| **Should-cost price** | **2.91** |

Use it in a PL tender: bids far above 2.91 need a justification; bids far below may hide quality cuts. See [`../08-pricing/06-private-label-pricing-and-strategy.md`](../08-pricing/06-private-label-pricing-and-strategy.md).

## 2. Worked example: evaluating a price increase request (synthetic)

The sunflower oil supplier asks for +8%. Index changes over the last 6 months (synthetic; take real ones from commodity sources):

| Component | Share | Index change | Contribution |
|---|---|---|---|
| Crude sunflower oil | 62% | +9% | +5.58% |
| PET packaging | 12% | −4% | −0.48% |
| Conversion (energy, labour) | 10% | +2% | +0.20% |
| Logistics | 6% | +5% | +0.30% |
| Overheads + margin | 10% | 0% | 0.00% |
| **Justified increase** | | | **+5.6%** |

**Negotiation position:**
1. Accept at most 5.6%, not 8%.
2. Apply it only to goods produced with new-cost oil. If the supplier holds 2 months of stock bought at old prices, the increase starts in 2 months.
3. Add a symmetric clause: price reviewed quarterly against the same index, down as well as up, with a ±3% band to avoid constant changes.
4. Ask what the supplier absorbs through efficiency (e.g. half of the conversion change).
5. Check timing vs Ramadan: no cost price changes in the 8 weeks before Ramadan, when promo prices are locked.

```python
from purchasing_tools import justified_increase
w = {"oil": .62, "pack": .12, "conv": .10, "log": .06, "ovh": .10}
chg = {"oil": .09, "pack": -.04, "conv": .02, "log": .05}
justified_increase(w, chg)   # 0.056
```

Excel: shares in B2:B6, changes in C2:C6, `=SUMPRODUCT(B2:B6,C2:C6)`.

**Effect on retail price** (cost 10.00, net retail 13.33, 25% margin):

| Option | New cost | New net retail | Retail change | Margin |
|---|---|---|---|---|
| Keep margin % | 10.56 | 14.08 | +5.6% | 25.0% |
| Keep cash margin (3.33) | 10.56 | 13.89 | +4.2% | 24.0% |

For KVIs ([`../08-pricing/03-price-perception-and-kvis.md`](../08-pricing/03-price-perception-and-kvis.md)), check competitor prices before passing the increase on. You may hold price on KVIs and recover margin elsewhere.

## 3. Pass-through tracking: "rockets and feathers"

Track each supplier's cost price against its main index every quarter (synthetic):

| Quarter | Index change | Supplier cost change | Pass-through |
|---|---|---|---|
| Q1 | +20% | +12% (62% share → justified +12.4%) | Fair |
| Q2 | +5% | +6% | Above index |
| Q3 | −15% | 0% | **Not passed on** |
| Q4 | −5% | 0% | **Not passed on** |

The index ended the year roughly flat (1.20 × 1.05 × 0.85 × 0.95 ≈ 1.02), but the supplier's cost price is +18.7%. With a 62% share, the justified change is about +1.1%. The gap is a negotiation item worth (18.7% − 1.1%) × annual purchases.

```python
import numpy as np
idx = np.array([0.20, 0.05, -0.15, -0.05])
cost = np.array([0.12, 0.06, 0.0, 0.0])
cum_idx = np.prod(1 + idx) - 1            # +1.7%
cum_cost = np.prod(1 + cost) - 1          # +18.7%
justified = 0.62 * cum_idx                # +1.1%
```

## 4. Landed cost for imports (synthetic)

Rice 1,000 cartons:
- FOB USD 18 per carton; USD/SAR 3.75 (pegged).
- Sea freight 6,000 SAR; insurance 0.5% of (FOB + freight).
- Customs duty 5% on CIF (check the actual rate for each HS code in the Saudi tariff: https://zatca.gov.sa).
- Clearance and port 1,800; inland transport 1,500.

| Item | SAR |
|---|---|
| FOB (18,000 USD × 3.75) | 67,500.00 |
| Freight | 6,000.00 |
| Insurance 0.5% × 73,500 | 367.50 |
| **CIF** | **73,867.50** |
| Duty 5% × CIF | 3,693.38 |
| Clearance and port | 1,800.00 |
| Inland transport | 1,500.00 |
| **Landed cost** | **80,860.88** |
| Per carton | **80.86** |

- Import VAT (15%) is paid at customs but recovered as input VAT by a registered retailer: not a cost.
- Add the cost of capital for the transit time (45 days at 8% on 73,868 is ≈ 729 SAR) when comparing with a local distributor's price.
- Currency: USD purchases carry little FX risk because of the peg. EUR, CNY, INR and TRY purchases do, so hedge or agree prices in USD/SAR.

```python
from purchasing_tools import landed_cost
landed_cost(fob_fx=18000, fx_rate=3.75, freight=6000, insurance_rate=0.005,
            duty_rate=0.05, clearance=1800, inland=1500, units=1000)["per_unit"]   # 80.86
```

**Direct import vs local distributor:** if the distributor quotes 88.00 per carton, direct import saves 7.14 per carton (8.1%). But you take on MOQ (a container), a 45-60 day lead time with high variability (safety stock: [`../10-inventory/02-safety-stock-and-reorder-point.md`](../10-inventory/02-safety-stock-and-reorder-point.md)), quality risk and admin work. Direct import usually pays for A items with stable demand, not for the tail.

## 5. Unit cost comparisons

Normalize to cost per kg, litre or use (wash, diaper, sheet) across pack sizes and suppliers:

| SKU | Pack | Cost | Cost per L |
|---|---|---|---|
| Oil brand A | 1.5 L | 13.20 | 8.80 |
| Oil brand A | 1.8 L | 16.20 | 9.00 ← bigger pack costs more per L: ask why |
| Oil brand B | 1.5 L | 12.60 | 8.40 |
| Oil PL | 1.5 L | 11.10 | 7.40 |

Excel: `=Cost/SizeInLitres`. Flag with `=IF(AND(Size>PrevSize, CostPerL>PrevCostPerL),"Check","")` after sorting by brand and size. Also check that the retail price ladder follows ([`../08-pricing/02-price-ladders-and-architecture.md`](../08-pricing/02-price-ladders-and-architecture.md)).

## 6. Across formats

- **Grocery:** commodity-linked categories (oil, rice, sugar, flour, coffee, dairy powders) need index tracking. Subsidized or regulated items have their own rules.
- **Pharmacy:** many medicine prices are set by the regulator (SFDA, https://www.sfda.gov.sa). Cost discussions focus on bonus goods, rebates and non-regulated lines (cosmetics, supplements).
- **Electronics:** costs fall over a product's life. Expect price drops and price protection, not increases; track cost per spec (e.g. per inch of TV, per GB).
- **Fashion:** FOB costing sheet per style: fabric (metres × price), trims, CMT (cut-make-trim), duty, freight. Compare with target cost from target retail price and margin.
- **DIY:** steel, copper, cement and timber indices drive cost; freight is a large share for heavy items.

## 7. Common mistakes

1. Accepting a % increase without a cost breakdown or index.
2. Applying the raw material % to the whole price (oil +9% does not mean product +9%).
3. Accepting increases on stock bought at old cost.
4. No down-clause: you pay for rises and never get the falls.
5. Comparing import FOB with distributor delivered price without freight, duty, capital and risk.
6. Treating import VAT as cost.

## 8. Claude prompt

Skill: [`skills/cost-increase-review/SKILL.md`](skills/cost-increase-review/SKILL.md).

```
A supplier asks for a +[x]% cost increase on [products]. Here is my estimated
cost structure [shares] and index changes over [period] [values, sources].
Compute the justified increase, the SAR impact on annual purchases [value] at
requested vs justified, the retail options (keep % margin vs cash margin) with
KVI flags, and a negotiation position: accepted %, start date after old-cost
stock, quarterly symmetric review clause with a band, and questions to ask.
Show formulas.
```

## Open data practice

- Commodity price series: World Bank "Pink Sheet" monthly commodity prices (https://www.worldbank.org/en/research/commodity-markets) for sunflower oil, palm oil, rice, sugar, wheat.
- Pick a product, build a cost structure, compute the justified cost index monthly for 3 years, and plot it against a synthetic supplier price series to practise spotting "rockets and feathers".
