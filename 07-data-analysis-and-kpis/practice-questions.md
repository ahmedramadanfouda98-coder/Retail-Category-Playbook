# Practice Questions: KPIs and Data Analysis | أسئلة تدريبية: المؤشرات والتحليل

> **ملخص بالعربي:** أسئلة مقابلات وتمارين ذاتية مع إجابات محلولة بالأرقام. حاول تحل قبل ما تقرأ الإجابة. الأرقام وهمية.

---

**Q1. A category sold 1,150,000 SAR including VAT with a cost of 760,000 SAR (net). What are net sales, GP and GM%?**

Net sales = 1,150,000 / 1.15 = 1,000,000. GP = 1,000,000 − 760,000 = 240,000. GM = 24.0%. Common mistake: computing margin on VAT-inclusive sales gives 33.9%, which is wrong.

**Q2. Sales are +12% vs LY but the category grew only +3% LFL. Explain.**

The other +9 points come from non-like-for-like sources: new stores, new SKUs or a calendar shift (e.g. Ramadan falling in this period this year but not last year). Report LFL stores and LFL items separately and align LY on the Hijri calendar for Ramadan/Eid weeks.

**Q3. Average inventory at cost 400,000 SAR; annual GP 960,000; annual COGS 3,040,000. GMROI, stock turn, days of cover?**

GMROI = 960,000 / 400,000 = 2.4. Turn = 3,040,000 / 400,000 = 7.6. Cover = 365 / 7.6 = 48 days. Fine for ambient grocery, too high for fresh dairy (target < 10 days).

**Q4. Store in-stock is 97% but customers complain about availability. Why?**

The 97% is probably an unweighted SKU count. If the gaps are on A items, sales-weighted availability can be far lower. Also check phantom stock (system shows stock, shelf is empty), peak-hour gaps and online substitution rates. Measure lost sales = baseline daily units × OOS days × price.

**Q5. Penetration 30% → 27%, frequency 4.0 → 4.4, spend per trip flat. What happened to sales and what do you do?**

Sales index = 0.27 × 4.4 / (0.30 × 4.0) = 0.99, so −1%. Fewer buyers, existing ones buy more often: you are losing reach (range gaps, price image, competitor entry). Actions: check lost buyers' switching (loyalty data), new-to-category acquisition promos, gap analysis.

**Q6. Sixty SKUs make 80% of sales out of 300. Delist the other 240?**

No. First run ABC on GP as well as sales, check exclusive buyers (C items with loyal unique buyers), role (destination needs breadth), supplier terms, and space. Delist only C-C items with low exclusive buyer share and transferable demand. Typical first cut is 5-15% of SKUs, not 80%.

**Q7. New SKU at week 8: 60% of target ROS, trial 4% of category buyers, repeat 35%. Decide.**

Repeat 35% is healthy (≥ 25-30% for grocery), so the product works once tried. Low ROS comes from low trial: fix visibility (secondary display, sampling, digital) and recheck at week 12. Don't delist.

**Q8. Forecast A: MAPE 18%, bias +12%. Forecast B: MAPE 22%, bias +1%. Which for replenishment?**

Usually B. A systematically over-forecasts by 12%, creating excess stock and expiry. Bias is cheaper to fix than noise, but unless you fix it, B is safer. Use WAPE (volume-weighted) rather than MAPE, which explodes on slow movers.

**Q9. Write the SQL for weekly category sales vs same week LY.**

```sql
SELECT t.category, t.week, t.sales, l.sales AS sales_ly,
       ROUND(100.0*(t.sales - l.sales)/l.sales,1) AS vs_ly_pct
FROM (SELECT p.category, s.week, SUM(s.sales_net) sales
      FROM sales_weekly s JOIN products p USING(sku)
      WHERE s.year = 2026 GROUP BY 1,2) t
LEFT JOIN (SELECT p.category, s.week, SUM(s.sales_net) sales
      FROM sales_weekly s JOIN products p USING(sku)
      WHERE s.year = 2025 GROUP BY 1,2) l
  ON t.category = l.category AND t.week = l.week;
```

Caveat: week-to-week LY misaligns Ramadan. Use a Hijri mapping table for event weeks.

**Q10. Excel: sum net sales for category in B1 and week in B2 from table `Data`.**

`=SUMIFS(Data[sales_net], Data[category], $B$1, Data[week], $B$2)`. For vs LY add `Data[year], $B$3-1`, and wrap growth in `IFERROR(TW/LY-1, "")`.

**Q11. GP fell from 1,000,000 to 938,500. Traffic −4%, conversion flat, basket +2%, margin −4.16% relative (0.96 × 1.02 × 0.9584 = 0.9385). Which driver matters most?**

Log contributions: traffic ln(0.96) = −0.0408, basket ln(1.02) = +0.0198, margin ln(0.9584) = −0.0425, summing to ln(0.9385) = −0.0635. Share of −61,500 = contribution / −0.0635 × −61,500: traffic ≈ −39,500, basket ≈ +19,200, margin ≈ −41,200. Margin and traffic are equal problems. See [`kpi-tree.md`](kpi-tree.md).

**Q12. Basket rule: {hummus} → {pita}, support 2%, confidence 40%, pita support 8%. Lift? Meaning?**

Lift = 0.40 / 0.08 = 5. Hummus buyers are 5× more likely than average to buy pita: adjacency, bundle, or cross-coupon. Don't discount both; discount one and display the other.

**Q13. RFM: "champions" are 8% of customers and 41% of spend. What to do with them in Ramadan?**

Protect, don't discount: early access to Ramadan bundles, personalized reminders before salary week (around the 27th), availability guarantees on their top SKUs. Discounting them mostly subsidizes purchases they would make anyway.

**Q14. Store clustering gave 4 clusters but one cluster has 2 stores. Keep it?**

Not as a planogram cluster: too small to justify a version. Merge into the nearest cluster or handle as exceptions, unless those 2 stores are strategically different (e.g. flagship or airport) and you can execute bespoke ranges.

**Q15. Promo uplift +180%, but category sales flat that week. What do you check?**

Cannibalization (other SKUs in the sub-category dropped), pantry loading (post-promo dip), and whether category traffic changed. Compute NIGP including cannibalized margin and dip. See [`../09-promotions/05-promo-roi.md`](../09-promotions/05-promo-roi.md).

**Q16. Give three chart mistakes in a category review and fixes.**

(1) Pie with 12 slices → sorted bar. (2) Dual-axis sales and margin with misleading scales → two small charts or index both to 100. (3) Pareto without a cumulative line or GP view → Pareto with cumulative % and a second panel on GP. See [`analysis/chart-guidance.md`](analysis/chart-guidance.md).

**Q17. A supplier's fill rate is 92% by lines and 81% by units. Which to use and why are they different?**

Units (or value) for availability impact. Lines inflate performance when large lines (often promo or A items) are short-shipped. Negotiate a unit-based fill rate with OTIF definition (on time within agreed window, in full ≥ 98%).

**Q18. Price index vs competitor: unweighted 98, sales-weighted 103. Which is true?**

Sales-weighted: on items that drive sales you are 3% more expensive, while cheapness sits on low sellers. Shoppers notice the KVIs. Reprice top KVIs to ~100 and fund it from non-KVI items. See [`../08-pricing/05-competitor-price-monitoring.md`](../08-pricing/05-competitor-price-monitoring.md).
