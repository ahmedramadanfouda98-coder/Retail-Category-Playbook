# Price Elasticity: Hands-on Lab | مختبر مرونة السعر

> **ملخص بالعربي:** تطبيق عملي سريع لحساب مرونة السعر لعدة منتجات دفعة واحدة على بيانات Dunnhumby أو البيانات التجريبية، ثم تصنيف المنتجات: مرشح لرفع السعر، محرك للعروض، أو ثبات. الشرح النظري الكامل والأخطاء الشائعة في ملف التسعير. هنا الخطوات والكود والقراءة.

Theory, worked example and pitfalls: [`../../08-pricing/01-price-elasticity.md`](../../08-pricing/01-price-elasticity.md). This page is the lab.

---

## 1. Steps

1. Build weekly price and units per product (SQL in the pricing file, Dunnhumby `transaction_data` + `causal_data`).
2. Keep products with ≥ 40 weeks of sales and ≥ 3 distinct price points (rounded to 0.05).
3. For each product fit `ln(units) = a + E·ln(price) + b1·display + b2·mailer`.
4. Keep estimates with |t| ≥ 2 (|E| / SE ≥ 2) and E < 0.
5. Classify with margin: raise candidate (|E| < 1), promo engine (|E| > 2.5), hold (between).
6. Report a table and a scatter (x = E, y = margin %).

## 2. Python: batch elasticity over many products

```python
import numpy as np
import pandas as pd

def fit(df, controls):
    X = np.column_stack([np.ones(len(df)), np.log(df.price)] + [df[c].astype(float) for c in controls])
    y = np.log(df.units)
    beta, *_ = np.linalg.lstsq(X, y, rcond=None)
    resid = y - X @ beta
    dof = max(1, len(y) - X.shape[1])
    se = np.sqrt(np.diag(resid @ resid / dof * np.linalg.pinv(X.T @ X)))
    return beta[1], se[1]

def batch_elasticity(weekly, controls=("on_display", "in_mailer"), min_weeks=40, min_prices=3):
    """weekly: product_id, week, price, units, on_display, in_mailer (+ margin_pct optional)."""
    rows = []
    for pid, g in weekly[(weekly.units > 0) & (weekly.price > 0)].groupby("product_id"):
        if len(g) < min_weeks or g.price.round(1).nunique() < min_prices:
            continue
        e, se = fit(g, controls)
        rows.append({"product_id": pid, "weeks": len(g), "elasticity": round(e, 2),
                     "se": round(se, 2), "t": round(e / se, 1) if se > 0 else np.nan})
    r = pd.DataFrame(rows)
    r["reliable"] = (r.t.abs() >= 2) & (r.elasticity < 0)
    r["class"] = np.select([~r.reliable, r.elasticity > -1, r.elasticity < -2.5],
                           ["unreliable", "raise candidate", "promo engine"], "hold")
    return r.sort_values("elasticity")

# Synthetic self-test: 30 products with known elasticities between -0.5 and -3.5
rng = np.random.default_rng(0)
rows = []
for pid in range(30):
    true_e = rng.uniform(-3.5, -0.5)
    for w in range(80):
        promo = rng.random() < 0.2
        price = 10 * (0.8 if promo else 1.0) * rng.choice([1.0, 1.0, 0.95, 1.05])
        disp = int(promo and rng.random() < 0.5)
        units = np.exp(6 + true_e * np.log(price) + 0.3 * disp + rng.normal(0, 0.1))
        rows.append((pid, w, price, units, disp, int(promo), true_e))
wk = pd.DataFrame(rows, columns=["product_id", "week", "price", "units", "on_display", "in_mailer", "true_e"])
res = batch_elasticity(wk).merge(wk.groupby("product_id").true_e.first().round(2), on="product_id")
print(res.head(8).to_string(index=False))
print("Mean absolute error vs truth:", round((res.elasticity - res.true_e).abs().mean(), 2))
```

The self-test plants known elasticities and checks the estimates recover them, a habit worth keeping before trusting any model.

## 3. Excel (one product)

`=SLOPE(LN(units),LN(price))` for a quick read; `=LINEST(LN(units),CHOOSE({1,2,3},LN(price),display,mailer),TRUE,TRUE)` with controls. Copy the block per product or use a pivot + LET/LAMBDA in Excel 365:

```
=LET(u,FILTER(Data[units],Data[product]=A2), p,FILTER(Data[price],Data[product]=A2), SLOPE(LN(u),LN(p)))
```

## 4. Reading the output

| Class | Meaning | Action |
|---|---|---|
| Raise candidate | Units barely react to price | Test +3-5% in a store cluster (break-even loss table in `04-margin-vs-volume.md`) |
| Promo engine | Strong response | Use in flyers; check NIGP after cannibalization |
| Hold | Normal sensitivity | Keep at ladder position |
| Unreliable | Not enough price variation or confounded | Don't act on it; use category-level estimate |

## 5. Saudi/GCC notes

Add Ramadan and salary-week dummies when using local data; elasticities often rise during Ramadan for staples because shoppers compare flyers more.

## 6. Claude-ready prompt

Skill: [`../skills/price-elasticity/SKILL.md`](../skills/price-elasticity/SKILL.md).
