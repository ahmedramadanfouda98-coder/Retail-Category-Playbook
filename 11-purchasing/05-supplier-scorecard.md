# Supplier Scorecard | بطاقة تقييم الموردين

> **ملخص بالعربي:** بطاقة تقييم المورد تجمع مؤشرات الخدمة (نسبة التلبية بالوحدات، التسليم في الوقت وبالكامل OTIF، ثبات مدة التوريد)، الجودة، المؤشرات التجارية (نمو الربح، الهامش الصافي، الالتزام بالعروض)، ودقة الفواتير. كل مؤشر يتحول إلى درجة من 1 إلى 5 حسب حدود محددة، ثم نجمعها بأوزان. النتيجة تحدد: شريك استراتيجي، أخضر، أصفر، أو أحمر مع خطة تحسين. شارك المورد بطاقته فقط، وليس بطاقات الآخرين.

## 1. KPIs and definitions

| Area | KPI | Formula | Target (example) |
|---|---|---|---|
| Service | Fill rate (units) | Σ min(delivered, ordered) ÷ Σ ordered | ≥ 98% |
| Service | Fill rate (lines) | Lines delivered in full ÷ lines | ≥ 95% |
| Service | OTIF | Lines on time (≤ due date or window) AND in full ÷ lines | ≥ 95% |
| Service | Lead-time reliability | Lines delivered within ±1 day of promised lead time ÷ lines | ≥ 90% |
| Quality | Quality acceptance | 1 − rejected or damaged units ÷ delivered units | ≥ 99.5% |
| Quality | Shelf life at receipt | % of deliveries meeting the minimum remaining shelf life | 100% |
| Commercial | GP growth with us | GP TY ÷ GP LY − 1 | ≥ category growth |
| Commercial | Net-net margin | See [`02-trade-terms-and-net-net-cost.md`](02-trade-terms-and-net-net-cost.md) | ≥ category average |
| Commercial | Promo compliance | Promos delivered as agreed (stock, funding, price) ÷ promos | ≥ 95% |
| Admin | Invoice accuracy | Invoices matching PO price and receipt quantity ÷ invoices | ≥ 99% |
| Collaboration | Data and planning | Shares forecasts, stock, plans on time (1-5 scale by review) | ≥ 4 |

## 2. Scoring

Each KPI gets a 1-5 score from thresholds; the total is a weighted average.

| KPI | Weight | 2 if ≥ | 3 if ≥ | 4 if ≥ | 5 if ≥ |
|---|---|---|---|---|---|
| Fill rate (units) | 15% | 90% | 94% | 97% | 99% |
| OTIF | 15% | 70% | 80% | 90% | 95% |
| Lead-time reliability | 10% | 60% | 70% | 80% | 90% |
| Quality acceptance | 15% | 97% | 98% | 99% | 99.5% |
| GP growth | 10% | −5% | 0% | +5% | +10% |
| Net-net margin | 10% | 18% | 22% | 26% | 30% |
| Promo compliance | 10% | 70% | 80% | 90% | 95% |
| Invoice accuracy | 15% | 90% | 95% | 98% | 99% |

Rating:
- **Strategic partner** > 4.25
- **Green** 3.5-4.25
- **Amber** 2.5-3.5
- **Red** ≤ 2.5: improvement plan within 30 days

Adjust weights by category:
- Fresh: quality and shelf life up.
- Electronics: price protection and launch allocation added.
- Fashion: on-time to the season window counts more than fill rate.

## 3. Worked example (synthetic data)

Service KPIs come from the synthetic `po_lines` table. Quality, commercial and admin values are **synthetic** inputs.

| KPI | Supplier 2 | Score | Weighted |
|---|---|---|---|
| Fill rate units | 95.7% | 3 | 0.45 |
| OTIF | 69.0% | 1 | 0.15 |
| LT reliability | 93.7% | 5 | 0.50 |
| Quality | 99.6% | 5 | 0.75 |
| GP growth | +9.1% | 4 | 0.40 |
| Net-net margin | 24.3% | 3 | 0.30 |
| Promo compliance | 96.8% | 5 | 0.50 |
| Invoice accuracy | 96.3% | 3 | 0.45 |
| **Total** | | | **3.50 → Amber** |

All six synthetic suppliers score 2.70-3.50 (Amber).

**Why is OTIF only ~70% when the unit fill rate is ~96%?** Only 78-83% of lines arrive complete, and some complete lines are late. Unit fill rate hides many small shorts across lines; OTIF punishes each one. Agree which one is the contractual KPI.

```python
import pandas as pd
from purchasing_tools import service_kpis, scorecard

po = pd.read_csv("data/po_lines.csv")           # synthetic
k = service_kpis(po)                            # fill rate, OTIF, lead time, reliability
k = k.join(commercial_kpis)                     # your quality, GP growth, net-net, promo, invoice KPIs
sc = scorecard(k)                               # scores, weighted total, rating
```

`python code/purchasing_tools.py --data ../07-data-analysis-and-kpis/data` prints the full synthetic scorecard.

## 4. SQL (SQLite, synthetic `po_lines`)

```sql
SELECT supplier,
       COUNT(*) AS lines,
       ROUND(1.0 * SUM(MIN(qty_delivered, qty_ordered)) / SUM(qty_ordered), 3) AS fill_units,
       ROUND(AVG(qty_delivered >= qty_ordered), 3)                             AS fill_lines,
       ROUND(AVG(julianday(delivered_date) <= julianday(due_date)
                 AND qty_delivered >= qty_ordered), 3)                          AS otif,
       ROUND(AVG(ABS((julianday(delivered_date) - julianday(order_date))
                   - (julianday(due_date) - julianday(order_date))) <= 1), 3)   AS lt_reliability
FROM po_lines
GROUP BY supplier
ORDER BY otif;
```

## 5. Excel layout

Sheet `KPI`: one row per supplier, KPI values in columns C:J. Sheet `Thr`: thresholds in an 8 × 4 block (one row per KPI).

| Cell | Formula |
|---|---|
| Score for fill rate (K2) | `=1+COUNTIF(Thr!$B$2:$E$2,"<="&C2)` |
| … for each KPI | same with its threshold row |
| Total | Keep weights in row 1 above the score columns: `=SUMPRODUCT(K2:R2,$K$1:$R$1)` |
| Rating | `=IFS(S2>4.25,"Strategic",S2>3.5,"Green",S2>2.5,"Amber",TRUE,"Red")` |

Conditional formatting: 1-2 red, 3 amber, 4-5 green on score columns. Add a trend column (last quarter's total) and an arrow.

## 6. Review cadence

| Frequency | What | Who |
|---|---|---|
| Weekly | Fill rate and OTIF exceptions for top 10 suppliers; Ramadan weekly | Replenishment + buyer |
| Monthly | Full scorecard to top 20 suppliers | Buyer |
| Quarterly | Business review: scorecard trend, JBP progress, actions both ways | Category manager + supplier sales and supply chain leads |
| Annually | Input to terms negotiation and supplier segmentation | Category head |

Link consequences to scores: penalties or rebates on OTIF in the contract, access to joint promo plans and retail media for Green and above, and an improvement plan for Red (root causes, actions, weekly tracking for 8 weeks).

## 7. Across formats

- **Pharmacy:** add regulatory compliance (registration, batch traceability, cold chain), near-expiry returns handling, and recall response time.
- **Electronics:** launch allocation share vs market share, price protection paid on time, DOA (dead on arrival) rate, warranty service.
- **Fashion:** on-time to season window, sample approval cycle time, size ratio accuracy, compliance audits (labour, materials).
- **DIY:** order completeness for project bundles, damage rate (tiles, glass), lead time for special orders.

## 8. Common mistakes

1. Measuring only service, so suppliers with poor margin look "green".
2. KPI definitions differ from the supplier's: agree formulas and data source first.
3. Scorecard with no consequence.
4. Penalising the supplier for OOS caused by your own forecast errors. Separate "ordered late/too little" from "delivered short".
5. Too many KPIs (20+). Keep 8-10.

## 9. Claude prompt

Skill: [`skills/supplier-scorecard/SKILL.md`](skills/supplier-scorecard/SKILL.md).

```
I uploaded PO lines [supplier, sku, order_date, due_date, delivered_date,
qty_ordered, qty_delivered] and commercial KPIs per supplier [quality,
gp_growth, net_net_margin, promo_compliance, invoice_accuracy]. Compute fill
rate (units, lines), OTIF, lead-time mean/SD and reliability (+-1 day), score
each KPI 1-5 with these thresholds [paste], weight [paste], rate suppliers and
give the 3 biggest improvement actions per Amber/Red supplier. Explain any big
gap between unit fill rate and OTIF.
```
