# Promo Mechanics | آليات العروض

> **ملخص بالعربي:** آلية العرض تحدد من يستفيد وكم يكلفك. الخصم المباشر بسيط وواضح لكنه يمنح الخصم لكل عميل. "اشترِ 2 بسعر" يرفع حجم السلة. "اشترِ 1 واحصل على 1" يساوي خصم 50% وقد يسبب تخزينًا كبيرًا عند العميل. "حجم إضافي مجانًا" يحمي سعر الرف. نقاط الولاء تستهدف عملاءك فقط. الملف يحسب الخصم الفعلي لكل آلية والهامش بعدها، ويقترح الآلية المناسبة حسب الهدف ونوع المتجر.

---

## 1. Mechanics and their effective discount

| Mechanic | Example | Effective discount per unit | Best for | Risk |
|---|---|---|---|---|
| Temporary price reduction (TPR) | 19.95 → 15.95 | 20.1% | Traffic, KVIs, simple to communicate | Gives discount to every buyer, incl. loyal ones |
| Multi-buy "N for P" | 2 for 35 (reg 19.95) | `1 − 35/39.90` = 12.3% | Raising units per basket | Single-unit buyers get nothing (fine) or feel excluded |
| Buy X get Y free | Buy 1 get 1 (BOGO) | `Y/(X+Y)` = 50% | Trial, clearing stock, high-margin items | Pantry loading, deep cost |
| 3 for 2 | | 33.3% | Snacks, personal care, mix-and-match | Same as BOGO but less deep |
| Bonus pack / extra free | +20% free | `1 − 1/1.2` = 16.7% | Protects shelf price; supplier-funded | Needs special packs (lead time) |
| Mix & match | Any 3 for 25 | depends | Ranges with many variants (yogurts, chips) | POS system complexity |
| Bundle | Shampoo + conditioner 29.95 (reg 36.90) | 18.8% | Cross-sell, raise basket value | Low-margin item drags bundle margin |
| Gift with purchase (GWP) | Free pouch with perfume ≥ 199 | cost of gift / price | Beauty, fragrances, Eid gifting | Gift stock management |
| Spend & save | Spend 300, get 30 off | 10% at threshold | Basket size, events | Trips the threshold with high-margin items? Model it |
| Loyalty points multiplier | 5x points | points cost (e.g. 1 point = 0.01 SAR) | Targeted, protects price image | Only reaches members |
| Personalized coupon | 15% off for lapsed buyers | 15% on targeted users | Win-back, trial | Needs CRM data and app |
| Card-linked/bank offer | 10% cashback with Bank X | funded by bank | Electronics, big tickets | Not visible to all shoppers |
| Price lock / EDLP | "Same low price for 3 months" | permanent reduction | Price image, routine items | Lower peak uplift |

Formulas:

- TPR depth: `1 − promo price / regular price`
- N for P: `1 − P / (N × regular price)`
- Buy X get Y: `Y / (X + Y)`
- Extra free (% more product): `1 − 1 / (1 + extra%)`
- Bundle: `1 − bundle price / sum of regular prices`

---

## 2. Worked example (synthetic): same budget, three mechanics

Shower gel 500 ml, regular 19.95 SAR (net 17.35), cost 11.20, margin 6.15 (35.4%). Baseline 600 units/week. Supplier offers to fund 2.00 SAR/unit sold on promo. Expected response by mechanic (from past promos, synthetic):

| | TPR 15.95 | 2 for 35 | BOGO (buy 1 get 1) |
|---|---|---|---|
| Effective discount | 20.1% | 12.3% | 50.0% |
| Net price per unit sold | 13.87 | 15.22 | 8.67 |
| Unit margin incl. 2.00 funding | 4.67 | 6.02 | −0.53 |
| Expected units | 1,380 | 1,260 | 2,400 |
| Promo GP | 6,444 | 7,582 | −1,263 |
| Baseline GP (600 × 6.148) | 3,689 | 3,689 | 3,689 |
| Gross increment | **+2,755** | **+3,893** | **−4,951** |

**Reading:** the multi-buy wins: the shallower depth keeps more margin on every unit, and the two-unit requirement still lifts volume. Shoppers who want one unit buy at the regular price. BOGO doubles units but every unit loses money even with funding. Use BOGO only when the supplier funds most of the free unit, or to clear stock that would otherwise be written off.

(Net prices: TPR 15.95/1.15 = 13.87; 2-for-35 = 17.50/1.15 = 15.22 per unit; BOGO = 19.95/2/1.15 = 8.67 per unit.)

The full P&L must still subtract dip and cannibalization: see [`05-promo-roi.md`](05-promo-roi.md).

---

## 3. Choosing the mechanic by objective

| Objective | First choice | Avoid |
|---|---|---|
| Drive store traffic | Deep TPR on KVIs in the flyer | Multi-buy (less visible) |
| Raise basket size | Multi-buy, spend & save, bundles | Single-unit TPR |
| Trial of new product | Sampling, coupon, BOGO funded by supplier | Long TPR (sets low reference price) |
| Clear stock / end of season | Markdown ladder, BOGO, bundle with fast seller | Small discounts (too slow) |
| Protect price image on premium | GWP, bonus pack, loyalty points | Visible deep % off |
| Win lapsed customers | Personalized coupon | Mass TPR |
| Grow PL share | PL "price lock", PL vs NB comparison tags | BOGO on NB in same week |

### By retail type

| Type | Common mechanics | Note |
|---|---|---|
| Grocery | TPR, multi-buy, bonus packs, loyalty points | Weekly flyer drives most promo volume |
| Pharmacy | 2nd at 50%, bundles (vitamin + immunity), GWP in beauty | OTC medicines: follow SFDA promotion rules |
| Electronics | Bundles (console + game), bank cashback, trade-in, instalment 0% | Price-match guarantees during White Friday |
| Fashion | % off season, "buy 2 get 1", markdowns, member early access | Markdown ladder > random % |
| DIY | Project bundles, volume tiers (10+ bags of cement), seasonal clearance | Trade/contractor price lists separate from retail promos |

### KSA compliance notes (verify current rules)

- Discounts and seasonal sales in KSA require a licence through the Ministry of Commerce e-services, with the regular price shown and the discount real.
- Prize draws and competitions need separate approval.
- Prices must be shown including VAT.

---

## 4. Excel template: mechanic comparator

| | A | B | C | D |
|---|---|---|---|---|
| 1 | Input | TPR | N for P | Buy X get Y |
| 2 | Regular shelf price | 19.95 | 19.95 | 19.95 |
| 3 | Promo parameter | 15.95 (price) | N=2, P=35 | X=1, Y=1 |
| 4 | Net price per unit | `=B3/1.15` | `=35/2/1.15` | `=B2*X/(X+Y)/1.15` |
| 5 | Unit cost | 11.20 | 11.20 | 11.20 |
| 6 | Funding per unit | 2.00 | 2.00 | 2.00 |
| 7 | Unit margin | `=B4-B5+B6` | `=C4-C5+C6` | `=D4-D5+D6` |
| 8 | Expected units | 1380 | 1260 | 2400 |
| 9 | Promo GP | `=B7*B8` | `=C7*C8` | `=D7*D8` |
| 10 | Baseline GP | `=600*(19.95/1.15-11.2)` | same | same |
| 11 | Gross increment | `=B9-B10` | `=C9-C10` | `=D9-D10` |

## 5. Python: mechanic simulator

```python
def mech_margin(regular, cost, funding, mech, units, baseline_units, vat=0.15, **k):
    if mech == "tpr":
        net = k["promo_price"] / (1 + vat)
    elif mech == "n_for_p":
        net = k["p"] / k["n"] / (1 + vat)
    elif mech == "buy_x_get_y":
        net = regular * k["x"] / (k["x"] + k["y"]) / (1 + vat)
    elif mech == "extra_free":
        net = regular / (1 + k["extra"]) / (1 + vat)   # price per equivalent unit
    else:
        raise ValueError(mech)
    unit_margin = net - cost + funding
    base_gp = baseline_units * (regular / (1 + vat) - cost)
    return {"mech": mech, "net_price": round(net, 2), "unit_margin": round(unit_margin, 2),
            "promo_gp": round(unit_margin * units), "gross_increment": round(unit_margin * units - base_gp)}

for args in [dict(mech="tpr", promo_price=15.95, units=1380),
             dict(mech="n_for_p", n=2, p=35, units=1260),
             dict(mech="buy_x_get_y", x=1, y=1, units=2400)]:
    print(mech_margin(19.95, 11.20, 2.00, baseline_units=600, **args))
```

## 6. Common mistakes

- Comparing mechanics by headline % ("BOGO is 50%, so it's the best deal") instead of margin per unit.
- Running the same mechanic for every category.
- Multi-buys priced so that the single-unit price is better (e.g. 2 for 40 when regular is 19.95).
- Not setting POS limits on deep KVI promotions; traders and small shops buy out the stock.
- GWP without gift stock control: gifts run out on day 2 and shoppers complain.

## 7. Claude-ready prompt

```
Role: promo analyst. Input: one SKU's regular price (incl. VAT 15%),
unit cost ex VAT, supplier funding per unit, baseline weekly units, and
a list of candidate mechanics with expected units (or past promo history
[mechanic, depth, units]).
Tasks: compute effective discount, net price per unit, unit margin,
promo GP, gross increment vs baseline for each mechanic. If history is
given, estimate expected units per mechanic from it. Rank mechanics by
gross increment and explain the trade-off in 3 bullets. Flag any
mechanic where unit margin < 0.
```

## 8. Practice questions

1. Effective discount of "3 for 2"? → 1/3 = 33.3%.
2. Regular 12.50; "3 for 30". Effective discount? → 1 − 30/37.50 = 20%.
3. Bonus pack +25% free. Equivalent price cut? → 1 − 1/1.25 = 20%.
4. Why might a supplier prefer a bonus pack to a TPR? → Shelf price unchanged; reference price protected; the cost is product, not cash.
