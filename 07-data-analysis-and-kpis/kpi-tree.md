# KPI Tree | شجرة مؤشرات الأداء

> **ملخص بالعربي:** شجرة المؤشرات توضح كيف ترتبط المؤشرات ببعضها: الربح الإجمالي = المبيعات × نسبة الهامش، والمبيعات = عدد العملاء × تكرار الشراء × قيمة السلة. والعائد على المخزون يعتمد على الهامش ودوران المخزون، والتوافر يعتمد على دقة التوقع وأداء المورد. عندما يتراجع مؤشر في الأعلى، انزل في الشجرة لتعرف السبب الجذري بدل التخمين.

---

## 1. The tree

```mermaid
flowchart TD
    GP["Gross profit SAR"] --> S["Sales"]
    GP --> GM["Gross margin %"]
    S --> C["Customers (penetration × customer base)"]
    S --> F["Frequency (trips per buyer)"]
    S --> B["Spend per trip"]
    B --> I["Items per trip"]
    B --> ASP["Average selling price"]
    ASP --> PI["Price index"]
    ASP --> MIX["Mix: PL share, premium share"]
    S --> AV["Availability (in-stock %)"]
    AV --> FA["Forecast accuracy"]
    AV --> FR["Supplier fill rate & OTIF"]
    AV --> SS["Safety stock / service level"]
    GM --> FM["Front margin (cost price)"]
    GM --> PS["Promo share & promo ROI"]
    GM --> SH["Shrink, waste, markdown"]
    GM --> SI["Supplier income (rebates)"]
    GMROI["GMROI"] --> GM
    GMROI --> TURN["Stock turn"]
    TURN --> DOC["Days of cover"]
    TURN --> AGED["Aged / dead stock"]
    SPACE["GP per sqm"] --> GP
    SPACE --> SQM["Space allocated"]
```

Text version (for Excel or slides):

```
Gross profit = Sales × GM%
  Sales = Customers × Frequency × Spend per trip          (shopper lens)
        = Penetration × Customer base × Frequency × Items per trip × ASP
        = Σ ROS × Stores ranged × Weeks                    (range lens)
        × Availability factor                              (supply lens)
  GM% = Front margin − promo cost − shrink/waste/markdown + supplier income
GMROI = GM% / (1 − GM%) × Stock turn
Stock turn = 365 / Days of inventory
GP per sqm = GP / Space
```

## 2. Worked example (synthetic): diagnosing a GP decline

Dairy, 13 weeks TY vs LY. GP fell 6.1%.

| Level | KPI | LY | TY | Change | Contribution |
|---|---|---|---|---|---|
| 1 | GP (SAR) | 1,000,000 | 938,500 | −6.1% | |
| 2 | Sales | 4,000,000 | 4,080,440 | +2.0% | |
| 2 | GM % | 25.0% | 23.0% | −2.0 pts | main driver |
| 3 | Customers | 20,000 | 19,000 | −5.0% | |
| 3 | Frequency | 5.0 | 5.2 | +4.0% | |
| 3 | Spend per trip | 40.00 | 41.30 | +3.2% | |
| 4 | Promo share | 22% | 34% | +12 pts | margin dilution |
| 4 | PL share | 18% | 15% | −3 pts | margin dilution |
| 4 | In-stock % | 97.5% | 94.0% | −3.5 pts | likely cause of lost customers |

Check: 19,000 × 5.2 × 41.30 = 4,080,440 ✓; × 23% = 938,500 ✓.

**Story:** sales held only because existing buyers came more often on promotions; promo share jumped and PL share fell (NB promos cannibalized PL), cutting margin by 2 points. Availability fell, likely costing 1,000 customers. **Actions:** reduce NB promo weeks, protect PL gap during NB promos, fix availability on A items (safety stock, supplier fill rate).

### Decomposing the GP change (log method, adds up exactly)

For a product of factors `GP = Customers × Frequency × Spend per trip × GM%`, each factor's contribution to the total change = `ln(factor TY / factor LY) / ln(GP TY / GP LY) × (GP TY − GP LY)`.

| Factor | Ratio TY/LY | ln(ratio) | Share of ln change | SAR contribution |
|---|---|---|---|---|
| Customers | 0.950 | −0.0513 | 0.808 | −49,700 |
| Frequency | 1.040 | +0.0392 | −0.618 | +38,000 |
| Spend per trip | 1.0325 | +0.0320 | −0.504 | +31,000 |
| GM % | 0.920 | −0.0834 | 1.314 | −80,800 |
| **Total** | 0.9385 | −0.0635 | 1.000 | **−61,500** |

Python:

```python
import math

def log_decomp(ly, ty):
    """ly/ty: dicts of multiplicative factors. Returns SAR contribution of each factor."""
    total_ly = math.prod(ly.values()); total_ty = math.prod(ty.values())
    lt = math.log(total_ty / total_ly); delta = total_ty - total_ly
    return {k: round(math.log(ty[k] / ly[k]) / lt * delta) for k in ly}, round(delta)

ly = {"customers": 20000, "frequency": 5.0, "spend_per_trip": 40.00, "gm": 0.25}
ty = {"customers": 19000, "frequency": 5.2, "spend_per_trip": 41.30, "gm": 0.23}
print(log_decomp(ly, ty))
```

## 3. Excel layout for a KPI tree sheet

| | A | B | C | D | E |
|---|---|---|---|---|---|
| 1 | KPI | LY | TY | Change % | Contribution SAR |
| 2 | Customers | 20000 | 19000 | `=C2/B2-1` | `=LN(C2/B2)/LN($C$6/$B$6)*($C$6-$B$6)` |
| 3 | Frequency | 5 | 5.2 | | same pattern |
| 4 | Spend/trip | 40 | 41.3 | | |
| 5 | GM % | 0.25 | 0.23 | | |
| 6 | GP | `=PRODUCT(B2:B5)` | `=PRODUCT(C2:C5)` | `=C6/B6-1` | `=SUM(E2:E5)` (check = C6−B6) |

Visual: a horizontal waterfall from GP LY to GP TY with one bar per factor.

## 4. Which KPI owns which lever

| KPI moves | First lever to check | Owner |
|---|---|---|
| Customers / penetration | Price image (KVI index), range relevance, marketing reach | Category + Marketing |
| Frequency | Availability, loyalty offers, routine-item pricing | Category + CRM + Supply chain |
| Spend per trip | Multi-buys, adjacencies, premium/PL mix | Category + Space |
| GM % | Promo depth/share, cost price, PL, shrink | Category + Buying |
| Availability | Forecast, safety stock, supplier OTIF | Supply chain + Buying |
| GMROI / turn | Range tail, order quantities, lead times | Category + Supply chain |
| GP per sqm | Space allocation, range, margin mix | Category + Space |

## 5. Claude-ready prompt

```
Role: retail performance analyst.
Input: KPI table for a category, LY vs TY: customers, frequency,
spend_per_trip, gm_pct, promo_share, pl_share, in_stock_pct, price_index,
fill_rate, days_cover.
Tasks:
1. Check the identity Sales = customers x frequency x spend_per_trip.
2. Log-decompose the GP change into customers, frequency, spend per trip
   and GM% (contributions in SAR that add up).
3. Walk down the KPI tree: for the two biggest negative contributors,
   look at their drivers (promo share, PL share, in-stock, price index)
   and state the most likely root cause.
4. Recommend 3 actions with owner and expected KPI impact.
Output: decomposition table, a 5-line story, action table.
```
