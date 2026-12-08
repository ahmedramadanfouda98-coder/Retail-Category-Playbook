# Price Elasticity | مرونة السعر

> **ملخص بالعربي:** مرونة السعر تقيس نسبة تغير الكمية المباعة عندما يتغير السعر بنسبة 1%. لو المرونة -2 فإن خفض السعر 10% يرفع الكمية تقريبًا 20%. المنتجات الأساسية (أرز، زيت، حليب) غالبًا مرنة في العروض وأقل مرونة في السعر العادي، والمنتجات الكمالية أو المرتبطة بالعادة أقل حساسية. احسبها من بيانات أسبوعية (52 أسبوعًا على الأقل)، افصل أسابيع العروض والمواسم مثل رمضان، ولا تحكم على المرونة من أسبوع واحد. المرونة وحدها لا تكفي: اربطها بالهامش لتعرف هل الخفض يربح أم يخسر.

> All numbers on this page are invented for teaching. No real retailer, supplier or customer data.

**On this page:** [1. Big picture](#1-big-picture) · [2. Intuition first](#2-intuition-first-four-ideas) · [3. The formulas](#3-the-formulas) · [4. Worked examples](#4-worked-examples) · [5. Net incremental units](#5-worked-example-net-incremental-units) · [6. Monday in the store](#6-monday-in-the-store) · [7. Common mistakes](#7-common-mistakes) · [8. Memory cues](#8-memory-cues) · [9. Estimating from history](#9-estimating-elasticity-from-history-the-right-way) · [10. Dunnhumby case](#10-open-data-case-study-elasticity-on-dunnhumby) · [11. Claude prompt](#11-claude-ready-prompt) · [12. Mini quiz](#12-mini-quiz) · [Sources](#sources-links-only)

---

## 1. Big picture

> 🇪🇬 كل category manager بيسأل: "لو غيّرت السعر، الناس هتشتري أكتر ولا أقل، وبكام؟" والـ elasticity هي الرقم اللي بيجاوب.

Every price decision you make (a shelf price change, a promo, matching a competitor) is a bet on how shoppers will react.
Price elasticity is the number that tells you the size of that reaction: how much units move when price moves 1%.
Without it you can run a promo that lifts units and still loses money. In the rice example below, units rose 25% while gross profit fell 26%.
So elasticity is not a statistics exercise. It is the first check before any price or promo decision.

---

## 2. Intuition first: four ideas

> 🇪🇬 قبل أي معادلة: فيه منتجات الناس بتشتريها مهما كان سعرها، وفيه منتجات الناس بتعدّ فيها الريال.

### Idea 1: some products don't care about price, some care a lot

- You have a headache. Paracetamol went up 1 SAR. You still buy it. Need beats price → **inelastic**.
- You want a new TV. One store is 200 SAR cheaper, and you can compare online in 30 seconds. You switch, or you wait for a deal → **elastic**.

### Idea 2: a red promo tag moves people more than the price itself

Cut rice by 2 SAR quietly and forever: few people notice. Put a big "OFFER" tag on it for one week: shoppers rush, and many buy for the next month.
Same product, two different reactions. So one product has two numbers: a **regular** elasticity and a **promo** elasticity.

### Idea 3: one product's price moves another product's sales

- Brand A oil gets more expensive → Brand B oil sells more. They replace each other → **substitutes**.
- Pasta gets cheaper → pasta sauce sells more. They are bought together → **complements**.

### Idea 4: more units does not mean more profit

A discount cuts the margin on **every** unit, not just the extra ones. So units must grow by a lot just to stand still. Elasticity tells you the units; the margin tells you if that is enough.

---

## 3. The formulas

> 🇪🇬 دلوقتي نحوّل الأفكار لأرقام: نسبة تغير الكمية على نسبة تغير السعر.

**Own-price elasticity (E)** = % change in quantity ÷ % change in price.

It is almost always negative: price up, units down. We judge size by the absolute value.

| E | Type | 10% price cut gives | Revenue after the cut |
|---|---|---|---|
| -0.5 | Inelastic (\|E\| < 1) | ~+5% units | Falls |
| -1 | Unit elastic | ~+10% units | About unchanged |
| -2.5 | Elastic (\|E\| > 1) | ~+25% units | Rises; profit depends on margin |

**Cross-price elasticity (Exy)** = % change in quantity of X ÷ % change in price of Y.

- Positive = substitutes. Negative = complements. Near zero = unrelated.

**Two ways to measure % change**

- Simple: `%Δ = new / old - 1`. Easy, but gives a different answer depending on direction.
- Midpoint (arc): `%Δ = (new - old) / average(new, old)`. Use this when you compare two points. It gives the same answer whichever direction you move.

**Break-even uplift for a discount**

`Break-even uplift = d / (m - d)`

- `d` = discount as a share of the net price (ex VAT)
- `m` = margin % before the discount (ex VAT)

This is the % increase in units you need just to keep gross profit the same.

**Average elasticity in published research.** Two well-known meta-analyses report overall average price elasticities across all the studies they reviewed: about **-1.76** (Tellis, 1988; 367 elasticities) and **-2.62** (Bijmolt, van Heerde & Pieters, 2005; 1,851 elasticities from 81 studies). These are study-wide averages, not a regular-price figure and a promo figure. Use them for orientation only. Always estimate on your own data.

### Indicative ranges by retail type (synthetic, for orientation)

| Retail type | Example item | Regular-price E | Promo E | Why |
|---|---|---|---|---|
| Grocery staple | Basmati rice 5 kg | -0.8 to -1.5 | -2.5 to -4 | Stockpiling: shoppers buy ahead on deal |
| Grocery impulse | Chocolate bar | -1.5 to -2.5 | -2 to -3 | Easy to switch brands |
| Pharmacy OTC | Paracetamol 24s | -0.3 to -0.8 | -1 to -1.5 | Need-driven; brand trust |
| Pharmacy beauty | Moisturiser 50 ml | -1.2 to -2 | -2 to -3.5 | Discretionary, comparable |
| Electronics | 55" TV | -2 to -4 | -3 to -6 | High ticket, easy online comparison |
| Fashion | Basic T-shirt | -1 to -2 | -2 to -4 (end of season) | Seasonal value decay |
| DIY | Paint 4 L | -0.8 to -1.5 | -1.5 to -2.5 | Project-driven, low frequency |

---

## 4. Worked examples

> 🇪🇬 نفس الأفكار بالأرقام، من pharmacy لـ TV لـ أرز لـ charger، خطوة خطوة.

All prices in SAR. Simple % change unless stated.

### 4.1 Own-price E: pharmacy vs electronics

**Paracetamol 24s (pharmacy)**

- Price 10 → 11 SAR = **+10%**. Units 500 → 480 = **-4%**.
- `E = -4 / 10 = -0.4` → inelastic.
- Revenue 5,000 → 5,280 SAR. The increase paid off.

**55" TV (electronics)**

- Price 2,000 → 1,800 SAR = **-10%**. Units 50 → 65 = **+30%**.
- `E = 30 / -10 = -3` → very elastic.
- Revenue 100,000 → 117,000 SAR.

### 4.2 Regular vs promo: Basmati rice 5 kg (grocery)

Start: 40 SAR, 1,000 units a week.

| Move | New price | Price change | New units | Units change | E |
|---|---|---|---|---|---|
| Quiet permanent cut | 38 | -5% | 1,050 | +5% | **-1.0** |
| Promo with shelf tag | 32 | -20% | 1,700 | +70% | **-3.5** |

⚠️ Part of that +70% is stockpiling. Shoppers bought early, so next week's sales will drop. See section 5.

### 4.3 Cross-price

- **Substitutes:** Oil A 20 → 22 SAR (+10%). Oil B units 300 → 330 (+10%). `Exy = 10 / 10 = +1.0`.
- **Complements:** Pasta 5 → 4 SAR (-20%). Sauce units 200 → 230 (+15%). `Exy = 15 / -20 = -0.75`.

### 4.4 Break-even: moisturiser (pharmacy beauty)

- Net price (ex VAT) 50 SAR, cost 30 SAR → unit margin 20 SAR, `m = 40%`.
- Discount 10% → `d = 10%`, price 45, unit margin 15 SAR.
- Break-even uplift = `0.10 / (0.40 - 0.10) = 0.10 / 0.30 = +33%`.
- If promo E = -2, units grow only ~20%: 100 → 120.
- Profit before: `100 × 20 = 2,000 SAR`. After: `120 × 15 = 1,800 SAR`. **We lose 200 SAR a week.**

### 4.5 New example: 20W phone charger (electronics)

Elastic product, revenue up, profit still down. Prices ex VAT.

| | Before | After |
|---|---|---|
| Price | 60 SAR | 51 SAR (-15%) |
| Unit cost | 36 SAR | 36 SAR |
| Unit margin | 24 SAR (m = 40%) | 15 SAR |
| Weekly units | 200 | 290 (+45%) |
| Revenue | 12,000 SAR | 14,790 SAR |
| Gross profit | 4,800 SAR | 4,350 SAR |

- Simple E = `45 / -15 = -3.0`.
- Midpoint E: `%ΔQ = 90 / 245 = +36.7%`; `%ΔP = -9 / 55.5 = -16.2%`; `E = -2.27`.
- Break-even uplift = `0.15 / (0.40 - 0.15) = +60%` → needs `4,800 / 15 = 320` units. It sold 290.
- **Lesson:** "elastic" does not mean "profitable to cut". Revenue rose 23%, gross profit fell 450 SAR a week.

### 4.6 Full case: Basmati rice 5 kg, KSA hypermarket (shelf prices incl. 15% VAT)

| | Before | After |
|---|---|---|
| Shelf price (incl. VAT) | 42.00 SAR | 38.00 SAR |
| Weekly units | 1,000 | 1,250 |
| Unit cost (ex VAT) | 28.00 SAR | 28.00 SAR |

**Step 1: elasticity**

- Simple: `%ΔQ = 1250/1000 - 1 = +25.0%`; `%ΔP = 38/42 - 1 = -9.52%`; `E = 25.0 / -9.52 = -2.63`
- Midpoint (arc): `%ΔQ = 250 / 1125 = +22.2%`; `%ΔP = -4 / 40 = -10.0%`; `E = -2.22`

Same data, two numbers. That is why you pick one method (midpoint) and stick to it.

**Step 2: is it profitable?**

| | Before | After |
|---|---|---|
| Net price (÷1.15) | 36.52 | 33.04 |
| Unit margin | 8.52 | 5.04 |
| Margin % | 23.3% | 15.3% |
| Weekly gross profit | 8,522 SAR | 6,304 SAR |

Units went up 25%, but gross profit fell 26%. Break-even uplift = `d / (m - d)`:
`d = 3.48 / 36.52 = 9.52%`, `m = 23.3%` → `0.0952 / (0.233 - 0.0952) = 69%`.
The cut needed **+69% units** to hold profit; it delivered +25%.

**Decision:** Keep the cut only if rice is a traffic KVI and the basket it brings is worth more than the 2,218 SAR/week lost. Check basket margin in loyalty data before you decide (see `../12-marketing-and-trade-marketing/`).

---

## 5. Worked example: NET incremental units

> 🇪🇬 الزيادة الحقيقية = زيادة العرض، ناقص اللي الناس اشترته بدري، ناقص اللي اتسحب من براند تاني عندك.

A promo report shows the promoted SKU only. The category tells the truth.

**Setup:** promo on Basmati rice Brand A. Baseline = 1,000 units a week.

| Week | Brand A units | vs baseline | Brand B (also yours) vs normal |
|---|---|---|---|
| Promo week | 1,800 | +800 | -150 |
| Week +1 | 800 | -200 | 0 |
| Week +2 | 800 | -200 | 0 |

**Step 1: gross promo uplift** = 1,800 - 1,000 = **+800** (the report says "+80%").

**Step 2: pull-forward (stockpiling)** = (800 - 1,000) + (800 - 1,000) = **-400**. Shoppers bought early and skipped the next two weeks.

**Step 3: cannibalization** = Brand B lost **-150**. Those shoppers just switched brands inside your shelf.

**Step 4: net incremental units** = 800 - 400 - 150 = **250 units**.

So the "+80%" in the report is really **250 incremental category units over 3 weeks**. We do not have the full category baseline here (only Brand A's 3,000 units over 3 weeks), so do not turn 250 into a category % uplift. Judge the promo on 250, then check if those 250 units paid for the discount on all 1,800.

---

## 6. Monday in the store

> 🇪🇬 خمس حاجات تعملها الأسبوع ده بالـ elasticity، مش بس تقرا عنها.

> 🗓️ **This week, using elasticity:**
>
> 1. **Before you sign any promo**, write three numbers on the form: break-even uplift `d / (m - d)`, the SKU's historical promo E (without Ramadan weeks), and the expected uplift (E × discount). If expected < break-even, ask the supplier to fund the gap or say no.
> 2. **Pick your 10 KVIs** (rice, oil, milk-type items shoppers know by heart). Keep these price-competitive. Work margin on the rest.
> 3. **Find 3 "raise candidates"**: SKUs with |E| < 1 and below-average margin (often OTC pharmacy, niche brands). Test a small increase (3-5%) in a few stores for 4 weeks.
> 4. **Pull last month's top promo** and redo it as net incremental: promo week uplift, minus the 2 weeks after, minus the drop in substitute SKUs.
> 5. **Write your 3 memory cues (section 8) on a card** next to your screen when you review the promo plan.

---

## 7. Common mistakes

> 🇪🇬 تلات غلطات بتتكرر كتير، وكل واحدة بتكلّف فلوس.

1. **Mixing up elastic and inelastic.** |E| > 1 = elastic (price cuts can grow revenue). |E| < 1 = inelastic (price cuts lose revenue; small increases can help). -0.6 is inelastic, not "a little elastic".
2. **Ignoring stockpiling and cannibalization.** The SKU report shows +800; the category gained 250. Always check the 2 weeks after and the substitute SKUs.
3. **Using one elasticity for every SKU.** Paracetamol (-0.4) and a TV (-3) behave nothing alike, and regular E differs from promo E for the same item. Estimate per SKU, or at least per sub-category and price type.

More pitfalls that appear when you estimate from data are in the table in section 9.

---

## 8. Memory cues

> 🇪🇬 تلات سطور تفتكر بيهم الفكرة كلها.

- **"Below 1, they don't care. Above 1, they count every riyal."**
- **"Positive = substitute, negative = companion."**
- **"Before the discount, ask: how many extra units just to not lose?"**

---

## 9. Estimating elasticity from history (the right way)

> 🇪🇬 إزاي تحسب الـ E من داتا محلك: 52 أسبوع على الأقل، وتفصل العروض والمواسم.

### Data you need

| Column | Notes |
|---|---|
| Week | ≥ 52 weeks, ideally 104 so each season appears twice |
| Avg net price paid | Sales value / units, per week |
| Units | Per week, same store set throughout |
| Promo flag | 1 if on promotion that week |
| Display / feature flag | If available (Dunnhumby `causal_data`) |
| Season flags | Ramadan, Eid, back to school, White Friday, salary week |

### Model

`ln(Units) = a + E × ln(Price) + b1 × Promo + b2 × Display + b3 × Ramadan + ... + error`

The coefficient on `ln(Price)` is the elasticity. The log-log form means the coefficient reads directly as "% change in units for 1% change in price".

### Excel template layout

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| 1 | Week | Price | Units | Promo | Ramadan | LN_Price | LN_Units |
| 2 | 2025-W01 | 38.0 | 1,240 | 1 | 0 | `=LN(B2)` | `=LN(C2)` |

- Quick elasticity, price only: `=SLOPE(G2:G105,F2:F105)`
- Fit quality: `=RSQ(G2:G105,F2:F105)`
- With controls (Excel 365 dynamic array): `=LINEST(G2:G105,CHOOSE({1,2,3},F2:F105,D2:D105,E2:E105),TRUE,TRUE)`
  LINEST returns coefficients **in reverse order** of the X columns: first value = Ramadan, then Promo, then LN_Price, then intercept. Row 2 of the output holds standard errors. If `|coefficient / std error| < 2`, do not trust the estimate.
- Predicted units at a new price P: `=EXP(intercept + E*LN(P) + b_promo*promo)`

### Python (pandas + numpy, no extra libraries)

```python
import numpy as np
import pandas as pd

def estimate_elasticity(df, price_col="price", units_col="units", controls=()):
    """Log-log OLS. df has one row per week. Returns dict of coefficients."""
    d = df[(df[price_col] > 0) & (df[units_col] > 0)].copy()
    X = np.column_stack([np.ones(len(d)), np.log(d[price_col])] +
                        [d[c].to_numpy(dtype=float) for c in controls])
    y = np.log(d[units_col].to_numpy(dtype=float))
    beta, *_ = np.linalg.lstsq(X, y, rcond=None)
    resid = y - X @ beta
    dof = len(y) - X.shape[1]
    sigma2 = resid @ resid / dof
    se = np.sqrt(np.diag(sigma2 * np.linalg.inv(X.T @ X)))
    names = ["intercept", "elasticity"] + list(controls)
    r2 = 1 - (resid @ resid) / ((y - y.mean()) @ (y - y.mean()))
    out = {n: (round(float(b), 3), round(float(s), 3)) for n, b, s in zip(names, beta, se)}
    out["r2"] = round(float(r2), 3)
    return out

# Synthetic check: true elasticity -1.8, promo adds 30%
rng = np.random.default_rng(7)
weeks = 104
price = rng.choice([42, 42, 42, 39, 36], weeks).astype(float)
promo = (price < 42).astype(int)
ramadan = np.zeros(weeks); ramadan[[10, 11, 12, 13, 62, 63, 64, 65]] = 1
units = np.exp(10.5 - 1.8 * np.log(price) + 0.26 * promo + 0.35 * ramadan
               + rng.normal(0, 0.08, weeks))
df = pd.DataFrame({"price": price, "units": units, "promo": promo, "ramadan": ramadan})
print(estimate_elasticity(df, controls=("promo", "ramadan")))
# -> elasticity about -1.7 (SE 0.26), promo +0.27, ramadan +0.33, r2 0.93
```

> When price only changes on promo weeks, price and promo flag move together and the model cannot separate them. You then get one combined "deal elasticity". That is fine for promo planning, but not for setting regular prices.

### SQL: weekly price and units per product (Dunnhumby Complete Journey)

```sql
-- transaction_data: household_key, BASKET_ID, DAY, PRODUCT_ID, QUANTITY, SALES_VALUE,
--                   STORE_ID, RETAIL_DISC, TRANS_TIME, WEEK_NO, COUPON_DISC, COUPON_MATCH_DISC
-- Discounts are stored as negative numbers.
SELECT
    t.PRODUCT_ID,
    t.WEEK_NO,
    SUM(t.QUANTITY)                                                    AS units,
    SUM(t.SALES_VALUE)                                                 AS sales_paid,
    SUM(t.SALES_VALUE) / NULLIF(SUM(t.QUANTITY), 0)                    AS avg_price_paid,
    SUM(t.SALES_VALUE - t.RETAIL_DISC - t.COUPON_MATCH_DISC)
        / NULLIF(SUM(t.QUANTITY), 0)                                   AS avg_shelf_price,
    MAX(CASE WHEN c.display <> '0' THEN 1 ELSE 0 END)                  AS on_display,
    MAX(CASE WHEN c.mailer  <> '0' THEN 1 ELSE 0 END)                  AS in_mailer
FROM transaction_data t
LEFT JOIN causal_data c
       ON c.PRODUCT_ID = t.PRODUCT_ID AND c.STORE_ID = t.STORE_ID AND c.WEEK_NO = t.WEEK_NO
WHERE t.QUANTITY > 0
GROUP BY t.PRODUCT_ID, t.WEEK_NO;
```

Feed the output into `estimate_elasticity()` with `controls=("on_display", "in_mailer")`.

### Cross-elasticity in one extra column

Add `ln(competitor_or_substitute_price)` as a control. Its coefficient is the cross-elasticity. Example: private label rice units on ln(national brand rice price). A coefficient of +0.6 means a 10% NB price rise lifts PL units 6%.

### Pitfalls when estimating

| Mistake | Why it hurts | Fix |
|---|---|---|
| Reading elasticity off one promo week | Display, flyer and stock-up inflate the response | Use ≥ 52 weeks and control for display/feature |
| Ignoring Ramadan / Eid / salary week | Demand spikes look like price response | Add season dummies; see `../13-seasonality-gcc/` |
| Using revenue instead of units | Revenue already contains price, so the estimate is biased | Regress units |
| Mixing stores that opened or closed | Volume changes from store count | Use a like-for-like store set |
| Treating post-promo dip as noise | Overstates true incremental volume | Model the 2-4 weeks after promo separately (`../09-promotions/03-baseline-and-uplift.md`) |
| Assuming the same E at every price | Elasticity often grows near price thresholds (9.95 → 10.50) | Test threshold dummies |
| Positive elasticity reported | Usually a confound (price rose while distribution grew) | Check distribution, stock-outs, data errors |
| Simple % instead of midpoint | Same data gives -2.63 or -2.22 depending on method | Use midpoint (arc) when comparing two points |

---

## 10. Open-data case study: elasticity on Dunnhumby

> 🇪🇬 تمرين على داتا مفتوحة: تحسب الـ E لـ 20 منتج وتقرر مين ترفع سعره ومين تعمله عروض.

1. Load `transaction_data.csv`, `product.csv`, `causal_data.csv`.
2. Pick one `COMMODITY_DESC` with many price changes, e.g. `SOFT DRINKS` or `FROZEN PIZZA`.
3. Keep the top 20 `PRODUCT_ID`s by units. Run the SQL above.
4. For each product, run `estimate_elasticity()` with display and mailer controls.
5. Drop products with fewer than 40 weeks of sales or fewer than 3 distinct prices.
6. Plot elasticity (x) vs gross margin % (y). Products in the top-left (low sensitivity, high margin) are candidates for small price increases. Products in the bottom-right are promo engines.
7. Compare `BRAND = 'Private'` vs `'National'` average elasticity. Expect private label to be less elastic on its own price but sensitive to the national-brand price.

**What to write up:** a table with product, weeks, elasticity, std error, R², margin %, recommended action (raise / hold / promo-only).

---

## 11. Claude-ready prompt

> 🇪🇬 prompt جاهز تديه لـ Claude مع الداتا الأسبوعية، ويطلعلك الـ E والقرار لكل SKU.

```
Role: senior retail pricing analyst.
Input: a weekly table with columns [week, sku, price, units, promo_flag,
display_flag, season_flag]. Prices include 15% VAT; unit_cost is ex VAT.

Tasks:
1. Data checks: weeks per SKU, distinct price points, zero/negative rows,
   stock-out suspects (units = 0 while price normal). List problems first.
2. For each SKU with >= 40 weeks and >= 3 price points, fit
   ln(units) = a + E*ln(price) + b1*promo + b2*display + b3*season.
   Report E, standard error, R2.
3. Using margin % = (price/1.15 - unit_cost)/(price/1.15), compute the
   break-even uplift for a 10% cut: d/(m-d).
4. Classify each SKU: "raise candidate" (|E| < 1 and margin below
   category average), "promo engine" (|E| > 2.5 and break-even uplift
   < predicted uplift), "hold" otherwise.
Output: one table (SKU, weeks, E, SE, R2, margin %, break-even uplift,
predicted uplift for -10%, class, one-line action), then 3 bullet
recommendations. State every assumption. Do not invent data.
```

---

## 12. Mini quiz

> 🇪🇬 خمس أسئلة من السهل للصعب. جاوب الأول وبعدين بُص على الإجابات تحت.

1. A product has E = -2.2. Elastic or inelastic? If you cut the price 5%, roughly how much do units change, and does revenue go up or down?
2. In a supermarket, ground coffee drops 10% in price and coffee creamer units rise 4%. What is the cross-price elasticity? Substitutes or complements?
3. A yogurt 4-pack goes from 12 to 10 SAR, and weekly units go from 300 to 380. Calculate E with the **midpoint (arc)** method.
4. A shampoo has a net price (ex VAT) of 25 SAR and a cost of 15 SAR. The supplier wants a 15% discount (not supplier-funded). (a) What units uplift do you need to hold profit? (b) If promo E is about -3, do you accept?
5. Promo on sunflower oil Brand A, baseline 600 units/week. Promo week: Brand A sells 1,050, Brand B (also yours) drops 90 below normal. The next two weeks Brand A sells 540, then 570. What are the net incremental units for the category?

### Extra practice (number crunching)

6. Price goes 15.00 → 13.50 SAR and units 400 → 520. Midpoint elasticity?
7. E = -0.6 on a pharmacy OTC item with 35% margin. Should you cut price 10% to grow volume?
8. Your LINEST gives price coefficient -1.9 with standard error 1.4. What do you do?
9. Cross-elasticity of PL rice to NB rice price is +0.8. NB supplier raises cost and you pass +8% to the shelf. Effect on PL units?

<details>
<summary><b>Answers (click to open)</b></summary>

1. |E| > 1 → **elastic**. Units ≈ +11% (2.2 × 5). Revenue goes **up**: `0.95 × 1.11 = 1.055`, about +5.5%.
2. `Exy = +4 / -10 = -0.4`. Negative → **complements** (bought together).
3. `%ΔQ = 80 / 340 = +23.5%`; `%ΔP = -2 / 11 = -18.2%`; `E = 23.5 / -18.2 = -1.29`.
4. (a) `m = 10 / 25 = 40%`, `d = 15%` → `0.15 / (0.40 - 0.15) = +60%`. (b) E = -3 gives about +45% (3 × 15). Below 60% → **no**. Check: 100 units × 10 = 1,000 SAR before; 145 × 6.25 = 906 SAR after. Accept only if the supplier funds the gap or the basket margin covers it.
5. Gross uplift +450 (the report says "+75%"). Pull-forward: -60 and -30. Cannibalization: -90. Net = `450 - 60 - 30 - 90 = 270 units` over 3 weeks.
6. `%ΔQ = 120/460 = 26.1%`, `%ΔP = -1.5/14.25 = -10.5%`, `E = -2.48`.
7. Predicted uplift ≈ 6%; break-even = `0.10/(0.35-0.10) = 40%`. No. Consider a small increase instead.
8. t ≈ 1.36; not reliable. Add weeks or price variation, or use a category-level estimate.
9. About +6.4%, if PL price is held.

</details>

---

## Sources (links only)

- Tellis (1988), "The Price Elasticity of Selective Demand: A Meta-Analysis of Econometric Models of Sales", JMR 25(4): https://journals.sagepub.com/doi/10.1177/002224378802500401
- Bijmolt, van Heerde & Pieters (2005): https://doi.org/10.1509/jmkr.42.2.141.62296
- Dunnhumby Complete Journey user guide (in download pack): https://www.dunnhumby.com/source-files/
- Background on cross elasticity: https://en.wikipedia.org/wiki/Cross_elasticity_of_demand
