# RFM Segmentation (UCI Online Retail II) | تقسيم العملاء بنموذج RFM

> **ملخص بالعربي:** نموذج RFM يقسم العملاء حسب: متى اشترى آخر مرة (Recency)، كم مرة يشتري (Frequency)، وكم ينفق (Monetary). يعطي كل عميل درجة من 1 إلى 5 في كل محور، ثم نجمعهم في شرائح مثل "الأبطال" و"المعرضون للفقدان" و"النائمون". لكل شريحة إجراء تسويقي مختلف: مكافأة الأبطال، استرجاع المعرضين للفقدان بعرض شخصي، وعدم إهدار الميزانية على المفقودين. الملف يطبقه على بيانات UCI بـ Excel وSQL وPython.

---

## 1. Concept note

| Dimension | Measure | Score 5 = |
|---|---|---|
| Recency (R) | Days since last purchase | Most recent 20% |
| Frequency (F) | Number of orders/trips in the period | Top 20% |
| Monetary (M) | Spend in the period | Top 20% |

Segments from R and F (M used for prioritization inside each segment):

| Segment | R | F | Typical action |
|---|---|---|---|
| Champions | 4-5 | 4-5 | Reward, early access, don't over-discount |
| Loyal | 3-5 | 4-5 | Loyalty tiers, cross-category offers |
| Potential loyalist | 4-5 | 2-3 | Second/third purchase incentives |
| New | 4-5 | 1 | Onboarding, welcome offer on a 2nd trip |
| Need attention | 3 | 2-3 | Personalized reminders |
| At risk | 1-2 | 4-5 | Win-back with a strong personal offer (they were valuable) |
| About to sleep | 3 | 1 | Low-cost reminder |
| Hibernating | 1-2 | 2-3 | Occasional campaign only |
| Lost | 1-2 | 1 | Don't spend; reactivation test at most |

## 2. Worked example (synthetic): 5 loyalty members, snapshot 2026-06-30

| Member | Last purchase | Days | Orders 12m | Spend 12m (SAR) | R | F | M | Segment |
|---|---|---|---|---|---|---|---|---|
| A | 2026-06-28 | 2 | 48 | 9,600 | 5 | 5 | 5 | Champions |
| B | 2026-06-10 | 20 | 22 | 3,100 | 4 | 4 | 4 | Champions |
| C | 2026-03-02 | 120 | 30 | 5,200 | 1 | 5 | 5 | **At risk** |
| D | 2026-06-25 | 5 | 1 | 180 | 5 | 1 | 1 | New |
| E | 2025-09-15 | 288 | 2 | 260 | 1 | 2 | 2 | Hibernating |

(Scores come from quintile cut-offs computed over the full member base of ~40,000 synthetic members, not from these 5 rows alone.)

Member C is the priority: high value, gone quiet for 4 months (maybe moved to a competitor that opened nearby). Send a personalized offer on their top categories within the week.

## 3. Data: UCI Online Retail II

https://archive.ics.uci.edu/dataset/502/online+retail+ii (UK online retailer, 2009-2011). Columns: `Invoice, StockCode, Description, Quantity, InvoiceDate, Price, Customer ID, Country`. Clean: drop missing `Customer ID`, drop cancellations (`Invoice` starts with "C"), keep `Quantity > 0` and `Price > 0`.

## 4. Excel / Power Query

1. Power Query: load → filter as above → add `Value = Quantity * Price` → Group By `Customer ID`: Max of `InvoiceDate`, Count Distinct `Invoice`, Sum `Value`.
2. Sheet columns: `A Customer | B LastDate | C Orders | D Spend`; snapshot date in `H1` = max date + 1.
3. Recency days: `=$H$1-B2`
4. Scores (quintiles):
   - R: `=6-MATCH(PERCENTRANK.INC($E$2:$E$5000,E2),{0,0.2,0.4,0.6,0.8})` (lower days = higher score)
   - F: `=MATCH(PERCENTRANK.INC($C$2:$C$5000,C2),{0,0.2,0.4,0.6,0.8})`
   - M: same on D.
5. Segment (R in F2, F in G2):
```
=IF(AND(F2>=4,G2>=4),"Champions",IF(AND(F2>=3,G2>=4),"Loyal",IF(AND(F2>=4,G2>=2),"Potential loyalist",
 IF(F2>=4,"New",IF(AND(F2=3,G2>=2),"Need attention",IF(G2>=4,"At risk",IF(F2=3,"About to sleep",
 IF(G2>=2,"Hibernating","Lost"))))))))
```
6. Pivot: segment × count, sum of spend, share of spend.

Frequency ties: many customers have exactly 1 order, so quintiles collapse. Use rank with a tiny tie-breaker (`=C2+ROW()/1E6`) or fixed bands (1, 2, 3-4, 5-9, 10+).

## 5. SQL (NTILE)

```sql
WITH clean AS (
  SELECT "Customer ID" AS customer_id, Invoice, InvoiceDate, Quantity * Price AS value
  FROM online_retail
  WHERE "Customer ID" IS NOT NULL AND Invoice NOT LIKE 'C%' AND Quantity > 0 AND Price > 0
), c AS (
  SELECT customer_id,
         JULIANDAY((SELECT MAX(InvoiceDate) FROM clean)) - JULIANDAY(MAX(InvoiceDate)) + 1 AS recency_days,
         COUNT(DISTINCT Invoice) AS frequency,
         SUM(value) AS monetary
  FROM clean GROUP BY customer_id
)
SELECT *,
       6 - NTILE(5) OVER (ORDER BY recency_days) AS r,     -- most recent -> 5
       NTILE(5) OVER (ORDER BY frequency)          AS f,
       NTILE(5) OVER (ORDER BY monetary)           AS m
FROM c;
-- DuckDB/Postgres: replace JULIANDAY difference with DATE_DIFF('day', MAX(InvoiceDate), snapshot)
```

## 6. Python

Runnable: [`../code/python/rfm_segmentation.py`](../code/python/rfm_segmentation.py)

```bash
python rfm_segmentation.py --source uci --file online_retail_II.csv
python rfm_segmentation.py --source synthetic --data ../../data
```

Output: customers, average R/F/M, and value share per segment. A typical result: Champions ≈ 20-25% of customers and 45-60% of value.

## 7. From segments to category actions

| Segment | Category manager use |
|---|---|
| Champions | Which categories they buy that others don't → protect range and availability there |
| At risk | Categories they stopped buying first → price/availability problem in that category? |
| Potential loyalist | Categories missing from their basket vs Champions → targeted cross-category offers |
| New | First-trip categories → entry categories to keep sharp (often KVIs) |

**Track monthly:** a transition matrix of segment last month → this month. Watch flows from Loyal to At risk.

## 8. Saudi/GCC notes

- Ramadan and summer travel distort recency: many families travel in summer; recency jumps then recovers. Compare with the same Hijri/seasonal period.
- Expat population churn is structural (leaving the country), not always competitive loss. Keep "Lost" budgets small.
- Loyalty programmes in the region often link to banks/airlines: points cost per SAR must be part of offer economics.

## 9. Common mistakes

- Using all-time history: recency and frequency lose meaning. Use 12 months.
- Including cancellations and returns.
- Treating RFM as a one-off: segments must be refreshed monthly and used in campaigns.
- Sending discounts to Champions who would buy anyway (subsidized demand).

## 10. Claude-ready prompt

Skill: [`../skills/rfm-segmentation/SKILL.md`](../skills/rfm-segmentation/SKILL.md).
