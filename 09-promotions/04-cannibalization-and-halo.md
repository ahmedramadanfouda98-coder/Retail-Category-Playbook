# Cannibalization & Halo | التهام المبيعات والأثر الهالي

> **ملخص بالعربي:** عندما تعرض منتجًا، جزء من الزيادة يأتي من منتجات أخرى في نفس الفئة (العميل اشترى العصير المعروض بدل العصير الذي يشتريه عادة) وهذا "التهام". وجزء يأتي من الوقت (العميل اشترى مبكرًا وخزّن). وفي المقابل قد يجذب العرض عملاء جدد ويرفع مبيعات منتجات مكملة (عصير + كرواسون) وهذا "أثر هالي". الحكم الصحيح يكون على مستوى الفئة والسلة، لا على مستوى المنتج المعروض فقط. الملف يشرح القياس بالأرقام، وكود SQL وPython على بيانات Dunnhumby وInstacart.

---

## 1. Concept note

Where do promo units come from?

| Source | Good or bad for retailer | How to see it |
|---|---|---|
| Brand switching within category | Neutral to bad (margin shifts) | Other SKUs in category drop during promo |
| Size switching, same brand | Usually bad | Other sizes of the promoted brand drop |
| PL to NB switching | Bad (PL margin is usually higher) | PL units drop |
| Pantry loading (time shift) | Bad (pulls future sales forward) | Post-promo dip |
| Consumption increase (people use more: snacks, drinks) | Good | Category grows, no dip |
| Store switching (shoppers come from competitors) | Good, plus halo | More trips/new customers; category and store grow |
| Category expansion (new buyers) | Good | Category penetration rises |

**Key measures**

- Cannibalization rate = `(promo SKU incremental − category incremental) / promo SKU incremental`
- Category incremental = `category units in promo week − category baseline`
- Halo margin = incremental margin on other categories caused by the promo
- Halo attach lift = `attach rate of complement in promo baskets / attach rate in normal baskets`

---

## 2. Worked example (synthetic): orange juice promo (continued from `03-baseline-and-uplift.md`)

| | Baseline units | Promo week units | Change | Unit margin (SAR) | Margin change |
|---|---|---|---|---|---|
| Promoted OJ 1.4 L | 2,000 | 5,200 | +3,200 | see ROI file | |
| Other OJ brands | 3,100 | 2,600 | −500 | 2.20 | −1,100 |
| PL OJ | 1,200 | 900 | −300 | 2.40 | −720 |
| Other juice flavours | 2,400 | 2,300 | −100 | 0.70 | −70 |
| **Rest of juice category** | **6,700** | **5,800** | **−900** | 2.10 avg | **−1,890** |

- Category incremental = 3,200 − 900 = **2,300 units**
- Cannibalization rate = 900 / 3,200 = **28%**
- PL lost 300 units: watch this; PL is your highest-margin juice.

### Halo from basket data

| | Normal weeks | Promo week |
|---|---|---|
| Baskets with promoted OJ | 1,600 | 4,100 |
| Of those, with breakfast cereal | 9.0% | 12.0% |

The 3-point attach increase × 4,100 baskets = 123 extra cereal units × 3.25 SAR margin = **+400 SAR halo margin**.

Rule of thumb: halo is real but usually small (a few % of the promo's gross increment), except for true traffic drivers that bring new trips. Do not use "halo" to justify every loss-making promo; measure it.

---

## 3. Excel template

Sheet `Cannibal` (rows = SKUs of the category, for one promo event):

| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| SKU | Is promoted | Baseline units | Promo-week units | Change | Unit margin | Margin change |

- Change: `=D2-C2`
- Margin change: `=E2*F2`
- Promo SKU incremental: `=SUMIFS(E:E,B:B,1)`
- Rest of category change: `=SUMIFS(E:E,B:B,0)`
- Category incremental: `=SUM(E:E)`
- Cannibalization rate: `=-SUMIFS(E:E,B:B,0)/SUMIFS(E:E,B:B,1)`
- Cannibalized margin: `=SUMIFS(G:G,B:B,0,E:E,"<0")`

Sheet `Halo`:

- Attach rate normal: `=Baskets_with_both_normal/Baskets_with_promo_item_normal`
- Attach rate promo: `=Baskets_with_both_promo/Baskets_with_promo_item_promo`
- Halo units: `=(Attach_promo-Attach_normal)*Baskets_with_promo_item_promo`
- Halo margin: `=Halo_units*Complement_unit_margin`

---

## 4. Python: category-level cannibalization

```python
import pandas as pd

def cannibalization(weekly, promo_sku, promo_week, n_pre=4):
    """weekly: long table [week, sku, units, unit_margin]. Pre-average baseline per SKU."""
    pre = weekly[(weekly.week < promo_week) & (weekly.week >= promo_week - n_pre)]
    base = pre.groupby("sku").units.mean().rename("baseline")
    wk = weekly[weekly.week == promo_week].set_index("sku")[["units", "unit_margin"]]
    t = wk.join(base, how="outer").fillna({"units": 0})
    t["change"] = t.units - t.baseline
    t["margin_change"] = t.change * t.unit_margin
    sku_inc = t.loc[promo_sku, "change"]
    rest = t.drop(index=promo_sku)
    cat_inc = t.change.sum()
    return {
        "promo_sku_incremental": round(float(sku_inc)),
        "rest_of_category_change": round(float(rest.change.sum())),
        "category_incremental": round(float(cat_inc)),
        "cannibalization_rate": round(float(-rest.change.sum() / sku_inc), 3),
        "cannibalized_margin": round(float(rest.loc[rest.change < 0, "margin_change"].sum())),
    }

rows = []
for wk in range(1, 6):
    promo = wk == 5
    rows += [(wk, "OJ promo", 5200 if promo else 2000, 1.31),
             (wk, "OJ other", 2600 if promo else 3100, 2.20),
             (wk, "OJ PL", 900 if promo else 1200, 2.40),
             (wk, "Other flavours", 2300 if promo else 2400, 0.70)]
weekly = pd.DataFrame(rows, columns=["week", "sku", "units", "unit_margin"])
print(cannibalization(weekly, "OJ promo", 5))
# {'promo_sku_incremental': 3200, 'rest_of_category_change': -900, 'category_incremental': 2300,
#  'cannibalization_rate': 0.281, 'cannibalized_margin': -1890}
```

### SQL: halo attach rate on Dunnhumby

```sql
-- Attach rate of a complement commodity in baskets with a given product,
-- split by whether the product was bought on discount (proxy for promo).
WITH focal AS (
  SELECT BASKET_ID, MAX(CASE WHEN RETAIL_DISC < 0 THEN 1 ELSE 0 END) AS on_deal
  FROM transaction_data
  WHERE PRODUCT_ID = :focal_product_id
  GROUP BY BASKET_ID
), comp AS (
  SELECT DISTINCT t.BASKET_ID
  FROM transaction_data t JOIN product p ON p.PRODUCT_ID = t.PRODUCT_ID
  WHERE p.COMMODITY_DESC = :complement_commodity      -- e.g. 'COLD CEREAL'
)
SELECT f.on_deal,
       COUNT(*)                                    AS focal_baskets,
       AVG(CASE WHEN c.BASKET_ID IS NOT NULL THEN 1.0 ELSE 0 END) AS attach_rate
FROM focal f LEFT JOIN comp c ON c.BASKET_ID = f.BASKET_ID
GROUP BY f.on_deal;
```

### SQL: basket value with vs without the promoted item (traffic quality)

```sql
WITH b AS (
  SELECT BASKET_ID, WEEK_NO, SUM(SALES_VALUE) AS basket_value,
         MAX(CASE WHEN PRODUCT_ID = :focal_product_id AND RETAIL_DISC < 0 THEN 1 ELSE 0 END) AS has_promo_item
  FROM transaction_data
  GROUP BY BASKET_ID, WEEK_NO
)
SELECT has_promo_item, COUNT(*) AS baskets, AVG(basket_value) AS avg_basket_value
FROM b WHERE WEEK_NO BETWEEN :w1 AND :w2
GROUP BY has_promo_item;
```

---

## 5. Open-data case study: cannibalization in Dunnhumby

1. Pick a commodity with frequent discounts, e.g. `SOFT DRINKS` or `BAG SNACKS`.
2. Weekly units per `PRODUCT_ID` (SQL from the pricing elasticity file).
3. Define a promo event: a product with `on_display = 1` or `in_mailer = 1` and price ≥ 15% below its 8-week median.
4. For each event: baseline per SKU = median of the 8 prior clean weeks. Run `cannibalization()`.
5. Summarize: average cannibalization rate by brand type (National vs Private), by depth band (15-25%, 25-35%, 35%+).
6. Expect deeper promotions and promotions on market leaders to cannibalize more in absolute units.
7. For the 5 biggest events run the halo attach SQL with 2-3 logical complements (soft drinks → bag snacks; pasta → pasta sauce).

---

## 6. Examples by retail type

| Type | Cannibalization pattern | Halo pattern |
|---|---|---|
| Grocery | Brand switching high in soft drinks, snacks, detergents | Breakfast, BBQ (meat + charcoal + disposables), Ramadan baskets |
| Pharmacy | Promo on one vitamin brand shifts from others; PL hit hard | Baby: diapers promo lifts wipes, creams |
| Electronics | New model promo kills old model | TV → wall mount, soundbar, HDMI, warranty |
| Fashion | Promo on denim line pulls from full-price denim | Basics → accessories |
| DIY | Paint brand A vs B | Paint → rollers, tape, filler, ladders |

## 7. Common mistakes

- Reporting promoted-SKU uplift as "category growth".
- Ignoring PL cannibalization: NB promotions funded by the supplier can quietly cut your most profitable sales.
- Claiming halo without a control (baskets may differ because promo-week shoppers differ).
- Promoting two substitutes in the same flyer.

## 8. Claude-ready prompt

```
Role: category analyst. Input: weekly SKU table for one category
[week, sku, brand_type, units, unit_margin, promo_flag] and optional
basket table [basket_id, week, sku, category].
Tasks:
1. For each promo event: baseline per SKU (median of 8 clean prior weeks),
   promoted SKU incremental, rest-of-category change, category
   incremental, cannibalization rate, cannibalized margin; split losses
   into same-brand, other NB, PL.
2. If baskets are given: attach rate of the 3 strongest complements in
   promo vs normal weeks, halo units and margin.
3. Rank events by category incremental margin.
Output: event table, then 3 recommendations (which promos to repeat,
which to redesign, which to stop).
```

## 9. Practice questions

1. Promo SKU +1,000 units; rest of category −600. Cannibalization rate? → 60%. Only 400 truly new category units.
2. Why is PL cannibalization worse than NB-to-NB switching? → PL margin per unit is usually higher, so every lost PL unit costs more margin.
3. Attach of tortilla chips in salsa baskets: 20% normally, 26% when salsa on promo; 3,000 promo baskets; chip margin 2 SAR. Halo margin? → 0.06 × 3,000 × 2 = 360 SAR.
