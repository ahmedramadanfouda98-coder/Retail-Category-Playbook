# Category Definition & Category Roles | تعريف الفئة وأدوار الفئات

> **ملخص بالعربي:** الفئة هي مجموعة منتجات يراها العميل قابلة للاستبدال أو مرتبطة بحاجة واحدة (مثال: "العناية بالطفل" تشمل الحفاضات والمناديل والكريمات). نعرّفها من منظور العميل لا من منظور المورد. بعد التعريف نعطي كل فئة "دورًا" في المتجر: وجهة (سبب زيارة المتجر)، روتينية (مشتريات يومية)، موسمية، أو ملاءمة (شراء سريع بهامش عالٍ). الدور يحدد كمية المساحة، مستوى السعر، عدد العروض، وعمق التشكيلة. الملف فيه نظام نقاط لتحديد الدور ومثال رقمي.

> **Note on `sku-roles.md`:** that file applies the four classic roles to SKUs. In the standard model these four roles belong to **categories**. Inside a category, SKUs and sub-categories get **strategies** (traffic building, profit generating, etc.), covered below. Both views are useful; just keep the levels clear.

---

## 1. Defining a category

**Rule:** define the category the way the shopper shops it, not the way suppliers or the old merchandise hierarchy group it.

### Category hierarchy (example: KSA grocery)

| Level | Example | Who decides at this level |
|---|---|---|
| Department | Fresh / Food / Non-food / Health & Beauty | Commercial director |
| Category | Baby care | Category manager |
| Sub-category | Diapers, wipes, baby food, baby toiletries | Category manager / buyer |
| Segment | Diapers: newborn, sizes 3-4, pants, overnight | Category analyst |
| Brand / PL | Brand A, Brand B, PL | Buyer |
| SKU | Brand A pants size 4, 52 pcs | Buyer / replenishment |

### Definition checklist

1. **Need**: what job does the shopper hire this category for? ("keep baby clean and dry")
2. **Substitution**: which products does the shopper consider as alternatives? Diapers and pants are substitutes; wipes are complements.
3. **Location**: where would the shopper look for it in the store/app?
4. **Data test**: high basket affinity and switching between items supports one category. Low switching suggests separate categories.
5. **Boundaries**: write down what is *not* included (e.g. baby formula sits in "baby nutrition", managed under pharmacy rules).

### Category definitions differ by format

| Format | Category example | Definition note |
|---|---|---|
| Grocery | "Breakfast" (cereal, oats, spreads, honey) vs separate categories | A "solution" category works if the shopper shops it together |
| Pharmacy | "Sun care" (sunscreen, after-sun, kids SPF) | Includes derma brands normally under "skin care" |
| Electronics | "Gaming" (consoles, games, controllers, headsets, gift cards) | Shopper-mission based, not supplier based |
| Fashion | "Modest wear" (abayas, hijabs, modest dresses) | Very important in GCC; separate category with its own seasons |
| DIY | "Painting" (paint, primers, rollers, brushes, tape, ladders) | Project-based category |

---

## 2. Category roles

| Role | Shopper view | Retailer goal | Typical share of categories | Price position | Space & range | Promo intensity |
|---|---|---|---|---|---|---|
| **Destination** | "I choose this store for this category" | Win traffic, define the store | 5-7% | Leader on KVIs (index ≤ 100) | Widest range, best location | High, visible |
| **Routine / Preferred** | "I buy it regularly here" | Consistent value, share of wallet | 55-60% | Competitive (100-103) | Full but rationalized | Medium |
| **Occasional / Seasonal** | "I buy it here at the right time" | Win the moment | 15-20% | Competitive in season | Flexible space, in/out | High in season |
| **Convenience** | "Good to find it here" | Margin, complete the basket | 15-20% | Above market (105-115) | Limited, best sellers only | Low |

### Role scoring (score each category 1-5)

| Dimension | Measure | Weight |
|---|---|---|
| Importance to target shopper | Household penetration × purchase frequency | 30% |
| Importance to retailer | Share of store sales and gross profit | 25% |
| Importance in the market | Category growth vs total market | 15% |
| Competitive importance | How visible this category is in competitors' flyers/price wars | 15% |
| Our capability | Supplier strength, PL availability, space | 15% |

Weighted score ≥ 4.0 → Destination candidate; 3.0-3.9 → Routine; 2.0-2.9 → Convenience; Seasonal is assigned by the seasonality index (peak month sales / average month ≥ 2.0), whatever the score.

### Worked example (synthetic): KSA hypermarket, 6 categories

| Category | Shopper (30%) | Retailer (25%) | Market (15%) | Competitive (15%) | Capability (15%) | Score | Seasonality index | Role |
|---|---|---|---|---|---|---|---|---|
| Fresh meat & poultry | 5 | 5 | 4 | 5 | 4 | **4.70** | 1.6 | Destination |
| Dairy & laban | 5 | 4 | 3 | 4 | 4 | **4.15** | 1.3 | Destination |
| Rice & oils | 4 | 4 | 3 | 5 | 4 | **4.00** | 1.9 | Destination |
| Snacks | 3 | 3 | 4 | 3 | 3 | **3.15** | 1.4 | Routine |
| Dates | 3 | 3 | 3 | 3 | 3 | 3.00 | **3.8** | Seasonal (Ramadan) |
| Batteries | 2 | 2 | 2 | 1 | 3 | **2.00** | 1.2 | Convenience |

Calculation for fresh meat: `0.30×5 + 0.25×5 + 0.15×4 + 0.15×5 + 0.15×4 = 4.70`.

**Check the mix:** 3 of 6 Destination is too many for a real store (you can't lead on everything). With 150+ categories, cap Destinations at ~5-8 and move the weakest to Routine.

---

## 3. Category strategies (applied to sub-categories and SKUs)

Roles answer "what is this category for in the store?" Strategies answer "what is each sub-category or SKU group for inside the category?"

| Strategy | Purpose | Typical SKUs | Main KPI |
|---|---|---|---|
| Traffic building | Bring shoppers into the store/aisle | High-penetration KVIs | Penetration, trips |
| Transaction building | Raise basket value | Multi-packs, complements, premium | Basket value, items per basket |
| Profit generating | Earn margin | PL, premium, convenience items | GP, margin % |
| Cash generating | Fast turnover, cash flow | Fast movers with supplier credit | Stock turn, days payable vs days of stock |
| Excitement creating | Newness, urgency | New launches, limited editions, seasonal | New product sales share |
| Image enhancing | Reinforce the brand of the store | Organic, local, premium, healthy | Customer perception surveys, NPS |
| Turf defending | Protect against a competitor | Items a competitor is attacking | Share vs competitor, price index |

**Example: dairy (Destination)**
- Traffic building: fresh milk 2 L, laban 2 L (KVIs, index ≤ 100)
- Transaction building: yogurt multi-packs, cheese
- Profit generating: PL yogurt, flavoured milk
- Excitement: protein yogurts, new flavours in Ramadan
- Image enhancing: organic and local farm milk

---

## 4. Excel template: role scoring

| | A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Category | Shopper | Retailer | Market | Competitive | Capability | Score | Seasonality idx | Role |
| 2 | Fresh meat | 5 | 5 | 4 | 5 | 4 | formula | 1.6 | formula |

- Weights in row 20 (B20:F20 = 0.30, 0.25, 0.15, 0.15, 0.15)
- Score: `=SUMPRODUCT(B2:F2,$B$20:$F$20)`
- Seasonality index from monthly sales (columns K:V = Jan-Dec): `=MAX(K2:V2)/AVERAGE(K2:V2)`
- Role: `=IF(H2>=2,"Seasonal",IF(G2>=4,"Destination",IF(G2>=3,"Routine","Convenience")))`
- Destination cap check: `=IF(COUNTIF(I:I,"Destination")>8,"Too many destinations","OK")`

Turning raw data into 1-5 scores: `=MATCH(PERCENTRANK.INC(range,x),{0,0.2,0.4,0.6,0.8})` gives 1-5 by quintile.

## 5. Python: role assignment from data

```python
import pandas as pd

W = {"shopper": .30, "retailer": .25, "market": .15, "competitive": .15, "capability": .15}

def quintile_score(s):
    return pd.qcut(s.rank(method="first"), 5, labels=[1, 2, 3, 4, 5]).astype(int)

def assign_roles(df, max_destinations=8):
    """df: category, penetration, frequency, sales_share, gp_share, market_growth,
    competitor_flyer_count, capability (1-5 manual), monthly sales m1..m12."""
    d = df.copy()
    d["shopper"] = quintile_score(d.penetration * d.frequency)
    d["retailer"] = quintile_score(d.sales_share + d.gp_share)
    d["market"] = quintile_score(d.market_growth)
    d["competitive"] = quintile_score(d.competitor_flyer_count)
    d["score"] = sum(d[k] * w for k, w in W.items())
    months = [f"m{i}" for i in range(1, 13)]
    d["season_idx"] = d[months].max(axis=1) / d[months].mean(axis=1)
    d["role"] = "Convenience"
    d.loc[d.score >= 3, "role"] = "Routine"
    d.loc[d.score >= 4, "role"] = "Destination"
    d.loc[d.season_idx >= 2, "role"] = "Seasonal"
    # cap destinations: keep the top N by score
    dest = d[d.role == "Destination"].sort_values("score", ascending=False)
    d.loc[dest.index[max_destinations:], "role"] = "Routine"
    return d[["category", "score", "season_idx", "role"]].sort_values("score", ascending=False)
```

### SQL: penetration and frequency by commodity (Dunnhumby, household level)

```sql
WITH hh AS (SELECT COUNT(DISTINCT household_key) AS n FROM transaction_data)
SELECT p.COMMODITY_DESC,
       COUNT(DISTINCT t.household_key) * 1.0 / MAX(hh.n)          AS household_penetration,
       COUNT(DISTINCT t.BASKET_ID) * 1.0 / COUNT(DISTINCT t.household_key) AS trips_per_buyer,
       SUM(t.SALES_VALUE)                                          AS sales
FROM transaction_data t
JOIN product p ON p.PRODUCT_ID = t.PRODUCT_ID
CROSS JOIN hh
GROUP BY p.COMMODITY_DESC
ORDER BY household_penetration DESC;
```

---

## 6. Common mistakes

- Defining categories by supplier ("Supplier X aisle"). Shoppers don't shop by supplier.
- Every category manager calls their category "Destination".
- Never revisiting roles. A category can move from Convenience to Routine as the store's shopper base changes (e.g. a new residential compound nearby).
- Giving a Convenience category deep promotions because a supplier funds them: you train shoppers to buy it only on deal and give away the margin this role exists to earn.
- Ignoring GCC seasonality: dates, Ramadan beverages, back-to-school and abayas before Eid behave as Seasonal even if their annual score is Routine.

## 7. Claude-ready prompt

```
Role: category strategy consultant.
Input: category table [category, household_penetration, trips_per_buyer,
sales_share, gp_share, market_growth_pct, competitor_flyer_mentions,
capability_1to5, monthly_sales_m1..m12].
Tasks:
1. Score each category 1-5 (quintiles) on shopper, retailer, market,
   competitive; use capability as given. Weighted score with 30/25/15/15/15.
2. Seasonality index = max month / average month. >= 2.0 -> Seasonal.
3. Assign roles: >=4 Destination (max 8), 3-3.9 Routine, <3 Convenience.
4. For each role, give price index target, promo intensity cap, space
   guidance.
5. Flag categories whose current promo share or price index does not fit
   the role.
Output: role table, guidance table, mismatch list, 5 bullets.
```

## 8. Practice questions

1. A KSA pharmacy chain: which categories are likely Destination? → Prescriptions, baby care (diapers + formula), derma skin care. Convenience: snacks, drinks, batteries near the till.
2. Category scores: 4.3, seasonality 2.4. Role? → Seasonal (the seasonality rule wins); plan it as a destination during its peak.
3. Why cap the number of Destination categories? → Each one needs price investment, space and availability. Too many dilute the investment and the store stands for nothing.

## Sources (links only)

- ECR Europe category management best practice (archive): https://www.ecr-community.org/
- The Partnering Group (originators of the 8-step model): https://www.thepartneringgroup.com/
