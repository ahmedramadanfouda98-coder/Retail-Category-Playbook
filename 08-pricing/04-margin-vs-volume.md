# Margin vs Volume | الهامش مقابل الحجم

> **ملخص بالعربي:** كل تخفيض سعر يحتاج زيادة في الكمية لتعويض الهامش المفقود، وكل رفع سعر يتحمل خسارة في الكمية إلى حد معين. القانون البسيط: الزيادة المطلوبة = نسبة الخفض ÷ (نسبة الهامش − نسبة الخفض). مثال: هامش 25% وخفض 10% يحتاج زيادة 67% في الكمية فقط لتبقى عند نفس الربح. الملف يحتوي جدول التعادل الجاهز، وتحليل جسر المبيعات (السعر/الحجم/المزيج) لشرح سبب تغير المبيعات عن العام الماضي، مع معادلات Excel وكود Python.

---

## 1. Concept note

Gross profit = units × unit margin. A price change moves both terms in opposite directions. The question is never "will volume go up?" but "will volume go up **enough**?"

**Break-even formulas** (m = margin % on net price, d = cut %, i = increase %, all as decimals of the old net price):

- Price cut: required unit uplift = `d / (m - d)`
- Price rise: tolerable unit loss = `i / (m + i)`

### Break-even table: unit uplift needed to keep gross profit after a price CUT

| Margin \ Cut | 5% | 10% | 15% | 20% | 25% |
|---|---|---|---|---|---|
| 20% | 33% | 100% | 300% | impossible | impossible |
| 25% | 25% | 67% | 150% | 400% | impossible |
| 30% | 20% | 50% | 100% | 200% | 500% |
| 35% | 17% | 40% | 75% | 133% | 250% |
| 40% | 14% | 33% | 60% | 100% | 167% |

### Break-even table: unit LOSS you can absorb after a price RISE

| Margin \ Rise | 5% | 10% | 15% |
|---|---|---|---|
| 20% | 20.0% | 33.3% | 42.9% |
| 25% | 16.7% | 28.6% | 37.5% |
| 30% | 14.3% | 25.0% | 33.3% |
| 35% | 12.5% | 22.2% | 30.0% |
| 40% | 11.1% | 20.0% | 27.3% |

Read it this way: at 25% margin, a 5% price rise is profitable unless you lose more than 16.7% of units. With elasticity -1.5, expected loss is ~7.5%, so the rise pays.

---

## 2. Worked example 1 (synthetic): price rise on a background item, KSA grocery

Canned chickpeas 400 g. Shelf 3.95 SAR, net 3.43, cost 2.50, margin 27.2%, 2,000 units/week, elasticity -1.2 (estimated).

Proposal: 4.25 SAR (+7.6%).

| | Now | After |
|---|---|---|
| Net price | 3.435 | 3.696 |
| Unit margin | 0.935 | 1.196 |
| Units (E = -1.2 → -9.1%) | 2,000 | 1,818 |
| Weekly GP | 1,870 | 2,174 |

Break-even loss = `0.076 / (0.272 + 0.076) = 21.8%`. Expected loss 9.1%. **+304 SAR/week GP (+16%)**, ~15,800 SAR/year for one SKU. Index vs competitor moves 100 → 107.6: acceptable for a background item (target 103-108).

## 3. Worked example 2 (synthetic): price cut on a KVI, with basket effect

Basmati rice 5 kg (hypothetical, from [`01-price-elasticity.md`](01-price-elasticity.md)): price 40 → 36 SAR, cost 32, units 1,000 → 1,250. The promo loses **3,000 SAR GP** in the promo week on the SKU (8,000 → 5,000), and **4,560 SAR** over 3 weeks for the rice category once pull-forward and cannibalization are counted.

Does traffic pay it back? From loyalty data (synthetic): average basket margin excluding rice = 18 SAR. Each **new** trip the promo attracts brings 18 SAR margin.

Break-even incremental trips = `3,000 / 18 = 167 trips` in the promo week per store cluster (`4,560 / 18 = 253` trips to cover the 3-week category loss). If the cluster has 25,000 trips/week, the promo must add **+0.7% trips** that week. Check with a test vs control store group for 6-8 weeks (method in `../09-promotions/03-baseline-and-uplift.md`).

## 4. Margin vs volume in other retail types

| Type | Typical trap | Better metric |
|---|---|---|
| Electronics | TV at 7% margin chased for volume | Margin per transaction including attach (bracket, HDMI, warranty at 40-60% margin). Track **attach rate** = transactions with accessory / TV transactions |
| Fashion | High initial markup, heavy end-of-season markdown | **Full-price sell-through %** and **maintained margin** (after markdowns), not initial margin |
| Pharmacy | Cutting OTC price (low elasticity) | Margin per script/basket, private-label share |
| DIY | Cheap paint to win projects | Project basket margin (paint + rollers + tape + filler) |
| Grocery | Promoting high-penetration items to death | Promo incremental margin after cannibalization (`../09-promotions/05-promo-roi.md`) |

---

## 5. Price-Volume-Mix (PVM) bridge: why did sales change vs last year?

A bridge splits the change in category sales into three effects:

- **Price effect** = Σ (P_TY − P_LY) × Q_TY
- **Volume effect** = (Total Q_TY − Total Q_LY) × average P_LY
- **Mix effect** = Σ Q_TY × P_LY − Total Q_TY × average P_LY

The three always add up to the total change.

### Worked example (synthetic): cooking oil category, H1 TY vs LY

| SKU | Q LY | P LY | Q TY | P TY | Sales LY | Sales TY |
|---|---|---|---|---|---|---|
| PL oil 1.5 L | 1,000 | 10.00 | 1,300 | 10.50 | 10,000 | 13,650 |
| Brand oil 1.5 L | 800 | 20.00 | 700 | 21.00 | 16,000 | 14,700 |
| Premium oil 1 L | 200 | 40.00 | 260 | 40.00 | 8,000 | 10,400 |
| **Total** | **2,000** | **17.00 avg** | **2,260** | | **34,000** | **38,750** |

| Effect | Calculation | SAR |
|---|---|---|
| Price | 0.5×1,300 + 1.0×700 + 0×260 | **+1,350** |
| Volume | (2,260 − 2,000) × 17.00 | **+4,420** |
| Mix | (13,000 + 14,000 + 10,400) − 2,260 × 17.00 = 37,400 − 38,420 | **−1,020** |
| **Total** | | **+4,750** ✓ |

**Reading:** sales grew 14% mostly on volume. Shoppers moved to PL, which pulls the average price down (negative mix). If PL margin % is higher than brand margin %, negative sales mix can still mean positive profit mix. Run the same bridge on gross profit.

### Excel layout

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| 1 | SKU | Q_LY | P_LY | Q_TY | P_TY | Price eff | Mix part |
| 2 | PL oil | 1000 | 10 | 1300 | 10.5 | `=(E2-C2)*D2` | `=D2*C2` |

- Avg P_LY (C6): `=SUMPRODUCT(B2:B4,C2:C4)/SUM(B2:B4)`
- Price effect: `=SUM(F2:F4)`
- Volume effect: `=(SUM(D2:D4)-SUM(B2:B4))*C6`
- Mix effect: `=SUM(G2:G4)-SUM(D2:D4)*C6`
- Check: `=SUMPRODUCT(D2:D4,E2:E4)-SUMPRODUCT(B2:B4,C2:C4)` must equal the sum of the three.

### Python

```python
import pandas as pd

def pvm_bridge(df):
    """df columns: sku, q_ly, p_ly, q_ty, p_ty. Returns dict of effects."""
    avg_p_ly = (df.q_ly * df.p_ly).sum() / df.q_ly.sum()
    price = ((df.p_ty - df.p_ly) * df.q_ty).sum()
    volume = (df.q_ty.sum() - df.q_ly.sum()) * avg_p_ly
    mix = (df.q_ty * df.p_ly).sum() - df.q_ty.sum() * avg_p_ly
    total = (df.q_ty * df.p_ty).sum() - (df.q_ly * df.p_ly).sum()
    assert abs(price + volume + mix - total) < 1e-6
    return {"price": round(price, 2), "volume": round(volume, 2),
            "mix": round(mix, 2), "total": round(total, 2)}

oil = pd.DataFrame({"sku": ["PL", "Brand", "Premium"],
                    "q_ly": [1000, 800, 200], "p_ly": [10, 20, 40],
                    "q_ty": [1300, 700, 260], "p_ty": [10.5, 21, 40]})
print(pvm_bridge(oil))   # {'price': 1350.0, 'volume': 4420.0, 'mix': -1020.0, 'total': 4750.0}
```

### SQL (generic sales table)

```sql
-- sales(sku, period, units, sales_value) with period in ('LY','TY')
WITH p AS (
  SELECT sku,
         SUM(CASE WHEN period='LY' THEN units END)        AS q_ly,
         SUM(CASE WHEN period='LY' THEN sales_value END)
           / NULLIF(SUM(CASE WHEN period='LY' THEN units END),0) AS p_ly,
         SUM(CASE WHEN period='TY' THEN units END)        AS q_ty,
         SUM(CASE WHEN period='TY' THEN sales_value END)
           / NULLIF(SUM(CASE WHEN period='TY' THEN units END),0) AS p_ty
  FROM sales GROUP BY sku
), a AS (SELECT SUM(q_ly*p_ly)/SUM(q_ly) AS avg_p_ly, SUM(q_ly) AS tq_ly, SUM(q_ty) AS tq_ty FROM p)
SELECT SUM((p_ty - p_ly) * q_ty)                    AS price_effect,
       MAX(a.tq_ty - a.tq_ly) * MAX(a.avg_p_ly)      AS volume_effect,
       SUM(q_ty * p_ly) - MAX(a.tq_ty * a.avg_p_ly)  AS mix_effect
FROM p CROSS JOIN a
WHERE p.q_ly > 0 AND p.q_ty > 0;   -- new and delisted SKUs: report separately
```

> New SKUs (no LY) and delisted SKUs (no TY) have no LY price or TY price. Report them as separate bars "New items" and "Lost items" in the bridge.

---

## 6. Common mistakes

- Using markup instead of margin in the break-even formula. 33% markup = 25% margin.
- Forgetting VAT: compute margin on net price, not shelf price.
- Assuming a price rise loses nothing because "nobody checks this price". Measure it: run the rise in a store cluster first.
- Reading a negative mix effect as bad news without checking margin mix.
- Comparing TY vs LY with a different store count. Use like-for-like stores.

## 7. Claude-ready prompt

```
Role: commercial finance partner for a category team.
Input A: price change proposals [sku, shelf_price_now, shelf_price_new,
unit_cost_ex_vat, weekly_units, elasticity (optional), item_group].
Input B (optional): LY and TY sales by SKU [sku, units_ly, sales_ly,
units_ty, sales_ty].
Tasks:
1. For each proposal: net prices (/1.15), margin %, break-even uplift or
   loss, expected unit change (if elasticity given), weekly GP change.
   Verdict: approve / test first / reject.
2. If Input B given: price-volume-mix bridge on sales AND on gross profit,
   with new/lost items as separate lines. Explain the bridge in 3 lines.
Output tables first, then max 5 bullets. Show formulas used.
```

## 8. Practice questions

1. Margin 30%, cut 15%. Units needed? → `0.15 / 0.15 = 100%`. You must double volume.
2. Margin 35%, rise 5%, elasticity -1.8. Do it? → Expected loss 9%; break-even 12.5%; yes, but test.
3. Sales +6% vs LY; bridge shows price +9%, volume -5%, mix +2%. Story? → Growth is all inflation/price; shoppers bought fewer units. Watch share and price index; volume loss may mean leakage to competitors.
4. Why can a TV at 6% margin be a good volume driver? → If the attach rate of accessories and warranty is high, margin per transaction can be 15-20%.
