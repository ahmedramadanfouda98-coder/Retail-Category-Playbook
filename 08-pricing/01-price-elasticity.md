# Price Elasticity | مرونة السعر

> **ملخص بالعربي:** مرونة السعر تقيس نسبة تغير الكمية المباعة عندما يتغير السعر بنسبة 1%. لو المرونة -2 فإن خفض السعر 10% يرفع الكمية تقريبًا 20%. المنتجات الأساسية (أرز، زيت، حليب) غالبًا مرنة في العروض وأقل مرونة في السعر العادي، والمنتجات الكمالية أو المرتبطة بالعادة أقل حساسية. احسبها من بيانات أسبوعية (52 أسبوعًا على الأقل)، افصل أسابيع العروض والمواسم مثل رمضان، ولا تحكم على المرونة من أسبوع واحد. المرونة وحدها لا تكفي: اربطها بالهامش لتعرف هل الخفض يربح أم يخسر.

---

## 1. Concept note

**Own-price elasticity (E)** = % change in quantity / % change in price.

- `E = -0.5`: inelastic. A 10% price cut adds ~5% units. Revenue falls.
- `E = -1`: unit elastic. Revenue unchanged.
- `E = -2.5`: elastic. A 10% cut adds ~25% units. Revenue rises; profit depends on margin.

**Cross-price elasticity (Exy)** = % change in quantity of X / % change in price of Y.

- Positive = substitutes (Brand A oil up, Brand B oil sells more).
- Negative = complements (pasta price down, pasta sauce sells more).
- Near zero = unrelated.

**Regular vs promo elasticity.** Shoppers react more to a temporary, signposted price cut than to a quiet permanent change. Published meta-analyses put average regular-price elasticity around -1.7 to -2.6 across categories (links at the end). Treat these as orientation only. Always estimate on your own data.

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

## 2. Worked example (synthetic): Basmati rice 5 kg, KSA hypermarket

| | Before | After |
|---|---|---|
| Shelf price (incl. VAT) | 42.00 SAR | 38.00 SAR |
| Weekly units | 1,000 | 1,250 |
| Unit cost (ex VAT) | 28.00 SAR | 28.00 SAR |

**Step 1: elasticity**

- Simple: `%ΔQ = 1250/1000 - 1 = +25.0%`; `%ΔP = 38/42 - 1 = -9.52%`; `E = 25.0 / -9.52 = -2.63`
- Midpoint (arc): `%ΔQ = 250 / 1125 = +22.2%`; `%ΔP = -4 / 40 = -10.0%`; `E = -2.22`

Use the **midpoint** method when you compare two points. It gives the same answer whichever direction you move.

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

## 3. Estimating elasticity from history (the right way)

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

---

## 4. Open-data case study: elasticity on Dunnhumby

1. Load `transaction_data.csv`, `product.csv`, `causal_data.csv`.
2. Pick one `COMMODITY_DESC` with many price changes, e.g. `SOFT DRINKS` or `FROZEN PIZZA`.
3. Keep the top 20 `PRODUCT_ID`s by units. Run the SQL above.
4. For each product, run `estimate_elasticity()` with display and mailer controls.
5. Drop products with fewer than 40 weeks of sales or fewer than 3 distinct prices.
6. Plot elasticity (x) vs gross margin % (y). Products in the top-left (low sensitivity, high margin) are candidates for small price increases. Products in the bottom-right are promo engines.
7. Compare `BRAND = 'Private'` vs `'National'` average elasticity. Expect private label to be less elastic on its own price but sensitive to the national-brand price.

**What to write up:** a table with product, weeks, elasticity, std error, R², margin %, recommended action (raise / hold / promo-only).

---

## 5. Common mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| Reading elasticity off one promo week | Display, flyer and stock-up inflate the response | Use ≥ 52 weeks and control for display/feature |
| Ignoring Ramadan / Eid / salary week | Demand spikes look like price response | Add season dummies; see `../13-seasonality-gcc/` |
| Using revenue instead of units | Revenue already contains price, so the estimate is biased | Regress units |
| Mixing stores that opened or closed | Volume changes from store count | Use a like-for-like store set |
| Treating post-promo dip as noise | Overstates true incremental volume | Model the 2-4 weeks after promo separately (`../09-promotions/03-baseline-and-uplift.md`) |
| Assuming the same E at every price | Elasticity often grows near price thresholds (9.95 → 10.50) | Test threshold dummies |
| Positive elasticity reported | Usually a confound (price rose while distribution grew) | Check distribution, stock-outs, data errors |

---

## 6. Claude-ready prompt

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

## 7. Practice questions

1. Price goes 15.00 → 13.50 SAR and units 400 → 520. Midpoint elasticity? → `%ΔQ = 120/460 = 26.1%`, `%ΔP = -1.5/14.25 = -10.5%`, `E = -2.48`.
2. E = -0.6 on a pharmacy OTC item with 35% margin. Should you cut price 10% to grow volume? → Predicted uplift ≈ 6%; break-even = `0.10/(0.35-0.10) = 40%`. No. Consider a small increase instead.
3. Your LINEST gives price coefficient -1.9 with standard error 1.4. What do you do? → t ≈ 1.36; not reliable. Add weeks or price variation, or use a category-level estimate.
4. Cross-elasticity of PL rice to NB rice price is +0.8. NB supplier raises cost and you pass +8% to the shelf. Effect on PL units? → About +6.4%, if PL price is held.

## Sources (links only)

- Tellis (1988): https://doi.org/10.1177/002224378802500402
- Bijmolt, van Heerde & Pieters (2005): https://doi.org/10.1509/jmkr.42.2.141.62296
- Dunnhumby Complete Journey user guide (in download pack): https://www.dunnhumby.com/source-files/
