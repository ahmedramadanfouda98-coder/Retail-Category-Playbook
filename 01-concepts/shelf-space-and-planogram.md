# Shelf Space & Planogram Logic | المساحة على الرف ومنطق البلانوجرام

> **ملخص بالعربي:** المساحة على الرف هي أغلى مورد في المتجر. نوزعها حسب حصة المبيعات والربح ودور الفئة، ثم نحدد عدد الواجهات (Facings) لكل صنف بحيث يكفي المخزون على الرف حتى موعد إعادة التعبئة التالي. البلانوجرام هو الرسم الذي يحدد مكان كل صنف: ترتيب حسب شجرة قرار العميل، منتجات الربح في مستوى النظر، الثقيل في الأسفل، والمكمّلات متجاورة. الملف فيه معادلة عدد الواجهات، تحليل المساحة مقابل المبيعات، مرونة المساحة، ومثال لإعادة توزيع رف، مع Excel وPython.

---

## 1. Concept note

### Space allocation, top-down

1. **Store → department → category**: based on sales and GP share, adjusted by role (Destination gets more, Convenience less) and by shopper flow.
2. **Category → sub-category**: space share ≈ blend of sales share and GP share, checked against days of supply.
3. **Sub-category → SKU (facings)**: enough stock on shelf to last between refills, minimum visibility, case-pack fit.

### Key metrics

| Metric | Formula | Use |
|---|---|---|
| Share of space | Sub-cat linear meters / category meters | Compare with sales and GP share |
| Space-to-sales index | `Share of sales / share of space × 100` | > 100: under-spaced; < 100: over-spaced |
| Sales per linear meter (per week) | Sales / linear meters | Compare bays and stores |
| GP per linear meter | Gross profit / linear meters | Best single space-productivity metric |
| Days of supply on shelf | Shelf capacity units / average daily units | Must exceed replenishment cycle + safety |
| Space elasticity | % change in units / % change in facings | Meta-analysis average ≈ 0.17 (link below). Expect 0.05-0.25 |

---

## 2. Facings: how many?

`Units needed on shelf = Avg daily units × (Days between refills + Safety days)`

`Units per facing = Depth (units front-to-back) × Height (units stacked)`

`Facings = MAX(Min facings, ROUNDUP(Units needed / Units per facing))`

Then check the **case-pack rule**: shelf capacity ≥ 1.5 × case pack, so a full case fits when the shelf is half-empty (reduces back-room stock).

### Worked example (synthetic): laban 2 L, KSA supermarket chiller

| Input | Value |
|---|---|
| Average daily units (per store) | 36 |
| Refill cycle | 1 day (daily dairy delivery) |
| Safety days | 0.5 (evening peak in Ramadan: use 1.0) |
| Depth × height per facing | 6 × 2 = 12 units |
| Case pack | 6 |
| Minimum facings | 2 |

Units needed = 36 × 1.5 = 54 → facings = ROUNDUP(54/12) = **5** → shelf capacity 60 units = 1.67 days of supply; 60 ≥ 1.5 × 6 ✓.

**Ramadan:** daily units rise to 58 and safety to 1.0 → 58 × 2 = 116 → **10 facings**. Plan a Ramadan planogram for dairy, juices and dates, or a secondary display.

---

## 3. Space-to-sales analysis

### Worked example (synthetic): shampoo bay, 6 m, KSA pharmacy

| Sub-category | Meters | Share of space | Share of sales | Share of GP | Space-to-sales | Space-to-GP |
|---|---|---|---|---|---|---|
| Anti-dandruff | 1.2 | 20% | 31% | 27% | 155 | 135 |
| Coloured/damaged hair | 1.8 | 30% | 22% | 24% | 73 | 80 |
| Natural/derma | 1.2 | 20% | 21% | 26% | 105 | 130 |
| Kids | 0.6 | 10% | 6% | 5% | 60 | 50 |
| Men | 0.6 | 10% | 12% | 11% | 120 | 110 |
| PL | 0.6 | 10% | 8% | 7% | 80 | 70 |

**Target space** = 50% sales share + 50% GP share, then rounded to 0.3 m shelf increments and checked against days of supply:

| Sub-category | Blended share | Target meters (6 m) | Rounded | Change |
|---|---|---|---|---|
| Anti-dandruff | 29.0% | 1.74 | 1.8 | +0.6 |
| Coloured/damaged | 23.0% | 1.38 | 1.5 | −0.3 |
| Natural/derma | 23.5% | 1.41 | 1.2 | 0 (math says 1.5; held at 1.2 to fit 6 m; first to gain space if growth continues) |
| Kids | 5.5% | 0.33 | 0.3 | −0.3 |
| Men | 11.5% | 0.69 | 0.6 | 0 |
| PL | 7.5% | 0.45 | 0.6 | 0 (strategic: keep PL visible next to leader) |

Rounded total = 6.0 m ✓. Role and strategy overrule pure math where justified (PL, growth segments) — write down why.

### Space elasticity: expected gain

`New units = Old units × (New facings / Old facings) ^ e`

Best seller Y goes from 3 to 5 facings, e = 0.15: `(5/3)^0.15 = 1.080` → **+8%**. If Y sells 25,000 SAR/month at 30% margin: +2,000 SAR sales, **+600 SAR GP/month** (this is the space gain used in the delist example in [`assortment-and-sku-rationalization.md`](assortment-and-sku-rationalization.md)).

---

## 4. Planogram rules of thumb

| Rule | Detail |
|---|---|
| Block by the CDT | First decision = biggest block. Diapers by size; shampoo by need (anti-dandruff, coloured) or by brand if shoppers are brand-first. Test with switching data |
| Vertical vs horizontal blocks | Vertical brand/segment blocks let the shopper scan one block top to bottom without walking; horizontal works for price tiers (premium higher, value lower) |
| Eye level (≈ 120-160 cm) | Profit generators, PL next to the brand leader, new launches |
| Waist level | Leaders and big sellers (shoppers find them anyway) |
| Bottom shelf | Heavy, bulky, value packs (rice 10 kg, water cases, detergents 5 L) |
| Top shelf | Niche, slow, light items; overstock not allowed in customer reach in some chains |
| Adjacency | Complements together: wipes next to diapers; pasta sauce next to pasta; rollers next to paint |
| Price flow | Consistent direction of price (low→high) along the traffic flow. In GCC stores test which direction works: traffic flow and store layout matter more than reading direction |
| Hot spots | Gondola ends (promos, seasonal), checkout (impulse), entrance (seasonal/Ramadan), cold-chain doors (beverages) |
| Facing minimums | 2 facings for most SKUs; 1 for tail; KVIs never fewer than days-of-supply rule |
| Shelf-ready packaging | Speeds up replenishment; plan depth around it |

### By retail type

| Type | Space unit | Key consideration |
|---|---|---|
| Grocery | Linear meter / chiller door | Days of supply, Ramadan resets, case pack |
| Pharmacy | Shelf meter + behind-counter | OTC medicines behind the counter where required; derma brands need expert zones |
| Electronics | Wall bay / display table | Live demo units, security, price tags with specs, accessories adjacent |
| Fashion | Rails, tables, wall bays | Size runs complete, colour blocking, front table rotation every 2-4 weeks |
| DIY | Bays + bulk racking | Project adjacency, heavy items low, trade-size packs separate |

---

## 5. Excel template

Sheet `Facings`:

| A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|
| SKU | Avg daily units | Refill days | Safety days | Depth | Height | Case pack | Min facings | Facings |

- Facings (I2): `=MAX(H2,ROUNDUP(B2*(C2+D2)/(E2*F2),0))`
- Capacity (J2): `=I2*E2*F2`
- Days of supply (K2): `=J2/B2`
- Case-pack check (L2): `=IF(J2>=1.5*G2,"OK","INCREASE")`
- Width used (M2, with N2 = product width cm): `=I2*N2`
- Bay check: `=IF(SUM(M2:M60)<=ShelfWidth_cm*Shelves,"FITS","OVER by "&SUM(M2:M60)-ShelfWidth_cm*Shelves&" cm")`

Sheet `Space_to_Sales`:

- Share of space: `=B2/SUM($B$2:$B$7)`
- Space-to-sales: `=D2/C2*100`
- Target meters: `=(0.5*D2+0.5*E2)*TotalMeters`
- Rounded to 0.3 m: `=MROUND(H2,0.3)`

## 6. Python: facings and greedy space allocation

```python
import math
import pandas as pd

def facings(daily_units, refill_days, safety_days, depth, height, min_f=2):
    return max(min_f, math.ceil(daily_units * (refill_days + safety_days) / (depth * height)))

print(facings(36, 1, 0.5, 6, 2))   # 5
print(facings(58, 1, 1.0, 6, 2))   # 10 (Ramadan)

def allocate_facings(skus, total_facings, e=0.15):
    """skus: DataFrame [sku, gp_now, facings_now, min_facings]. Greedy: give each extra facing
    to the SKU with the highest marginal GP, using GP(f) = gp_now * (f / facings_now) ** e."""
    s = skus.copy()
    s["f"] = s["min_facings"]
    gp = lambda r, f: r.gp_now * (f / r.facings_now) ** e
    for _ in range(int(total_facings - s.f.sum())):
        gains = s.apply(lambda r: gp(r, r.f + 1) - gp(r, r.f), axis=1)
        s.loc[gains.idxmax(), "f"] += 1
    s["gp_new"] = s.apply(lambda r: gp(r, r.f), axis=1)
    return s

bay = pd.DataFrame({"sku": ["Y", "A", "B", "C", "D"],
                    "gp_now": [7500, 4200, 2600, 900, 400],
                    "facings_now": [3, 3, 3, 3, 3],
                    "min_facings": [2, 2, 2, 1, 1]})
res = allocate_facings(bay, total_facings=15)
print(res[["sku", "facings_now", "f", "gp_now", "gp_new"]].round(0))
print("GP change:", round(res.gp_new.sum() - res.gp_now.sum()))
```

> Greedy allocation is optimal here because each SKU's GP curve has diminishing returns. Add days-of-supply minimums as `min_facings` before running it.

## 7. Common mistakes

- Equal facings for every SKU ("it looks tidy"). Fast sellers go out of stock; slow sellers sit for months.
- Facings set by supplier payments only. Paid space must still pass days-of-supply and GP-per-meter checks.
- One planogram for all stores. Cluster stores (size, shopper mix) and build 3-5 versions.
- No compliance check: a planogram that isn't executed is just a picture. Audit 10% of stores after each reset.
- Forgetting seasonal resets (Ramadan, back to school, summer beverages).

## 8. Claude-ready prompt

```
Role: space planner.
Input: bay data [sku, sub_category, avg_daily_units, refill_days,
depth_units, height_units, case_pack, width_cm, current_facings,
gp_13w], bay size [shelves, shelf_width_cm].
Tasks:
1. Required facings by days-of-supply (safety 0.5 day, min 2, tail 1).
2. Space-to-sales and space-to-GP by sub-category; target space = 50/50
   blend, rounded to shelf increments.
3. Reallocate remaining facings to maximize GP with space elasticity
   0.15 (greedy), within the bay width.
4. Planogram guidance: blocking order, eye-level items, adjacencies.
Output: facings table (current vs new), sub-category space table,
expected GP change, and a text layout shelf by shelf.
```

## 9. Practice questions

1. Daily units 20, refill every 2 days, safety 1 day, 4 deep × 3 high. Facings? → 20 × 3 = 60 / 12 = 5.
2. A sub-category has 25% of space and 15% of sales but 22% of GP. Over-spaced? → On sales yes (index 60), on GP slightly (88). Blended target ≈ 18.5%; reduce gradually.
3. Facings from 2 to 4 with e = 0.2. Unit uplift? → 2^0.2 = 1.149 → +15%.

## Sources (links only)

- Eisend (2014), shelf space elasticity meta-analysis: https://doi.org/10.1016/j.jretai.2013.03.003
