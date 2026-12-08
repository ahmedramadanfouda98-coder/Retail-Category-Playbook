# Promo Effectiveness: Campaign Response (Dunnhumby) | فعالية العروض والحملات

> **ملخص بالعربي:** بالإضافة إلى قياس أثر العرض على المنتج (موجود في مجلد العروض)، هذا الملف يقيس أثر الحملات الموجهة للعملاء: هل أنفقت الأسر التي استلمت الحملة أكثر من الأسر المشابهة التي لم تستلمها؟ نستخدم طريقة "الفرق في الفرق" على بيانات Dunnhumby (جداول الحملات والكوبونات)، ونحسب معدل استرداد الكوبونات، والإنفاق الإضافي، والعائد. مع معادلات Excel وكود SQL وPython.

Product-level promo measurement (baseline, uplift, cannibalization, ROI) is covered in depth in [`../../09-promotions/`](../../09-promotions/). This file adds **customer-level campaign evaluation**.

---

## 1. Concept note

A targeted campaign (mailer, app coupon, personalized offer) is judged by **incremental spend per targeted customer** vs a comparable control group.

```
Incremental spend = (Targeted: during − before) − (Control: during − before)
Campaign ROI = (Incremental spend × margin % − campaign cost) / campaign cost
```

Campaign cost = coupon discounts redeemed + printing/sending + any points cost.

## 2. Worked example (synthetic): app coupon campaign, KSA grocery

| Group | Households | Avg weekly spend before (4 wks) | During (4 wks) | Change |
|---|---|---|---|---|
| Targeted | 10,000 | 210 SAR | 236 SAR | +26 |
| Control (held out, same RFM mix) | 2,000 | 205 SAR | 214 SAR | +9 |

- Incremental spend per household per week = 26 − 9 = **17 SAR**
- Total incremental = 17 × 10,000 × 4 weeks = **680,000 SAR**
- Incremental GP at 24% = **163,200 SAR**
- Cost: 3,100 redemptions × 25 SAR coupon = 77,500 + app/CRM cost 10,000 = **87,500 SAR**
- ROI = (163,200 − 87,500) / 87,500 = **+86%**

Without the control group, the team would have claimed 26 SAR/week; 35% of that (9 / 26) was market movement (e.g. salary week, seasonal lift).

## 3. Dunnhumby data for campaigns

| Table | Columns |
|---|---|
| `campaign_desc` | DESCRIPTION (TypeA/B/C), CAMPAIGN, START_DAY, END_DAY |
| `campaign_table` | DESCRIPTION, household_key, CAMPAIGN (who received which campaign) |
| `coupon` | COUPON_UPC, PRODUCT_ID, CAMPAIGN |
| `coupon_redempt` | household_key, DAY, COUPON_UPC, CAMPAIGN |
| `transaction_data` | household_key, DAY, SALES_VALUE, … |

## 4. SQL: DiD for one campaign

```sql
-- Parameters: :camp (campaign id). Window: 28 days before start vs campaign days.
WITH c AS (SELECT CAMPAIGN, START_DAY, END_DAY FROM campaign_desc WHERE CAMPAIGN = :camp),
targeted AS (SELECT DISTINCT household_key FROM campaign_table WHERE CAMPAIGN = :camp),
spend AS (
  SELECT t.household_key,
         SUM(CASE WHEN t.DAY BETWEEN c.START_DAY - 28 AND c.START_DAY - 1 THEN t.SALES_VALUE ELSE 0 END) / 28.0 AS daily_before,
         SUM(CASE WHEN t.DAY BETWEEN c.START_DAY AND c.END_DAY THEN t.SALES_VALUE ELSE 0 END)
           / (c.END_DAY - c.START_DAY + 1.0)                                                         AS daily_during
  FROM transaction_data t CROSS JOIN c
  WHERE t.DAY BETWEEN c.START_DAY - 28 AND c.END_DAY
  GROUP BY t.household_key, c.START_DAY, c.END_DAY
)
SELECT CASE WHEN tg.household_key IS NOT NULL THEN 'targeted' ELSE 'control' END AS grp,
       COUNT(*)                                   AS households,
       AVG(daily_before)                          AS avg_daily_before,
       AVG(daily_during)                          AS avg_daily_during,
       AVG(daily_during - daily_before)           AS avg_change
FROM spend s LEFT JOIN targeted tg ON tg.household_key = s.household_key
GROUP BY grp;
```

Incremental daily spend = targeted avg_change − control avg_change.

**Caveat:** in Dunnhumby, campaigns were not randomly assigned: targeted households tend to be more engaged. Improve the control by matching: restrict control to households with similar pre-period spend (e.g. same pre-spend decile).

## 5. Python: matched DiD and redemption rate

```python
import pandas as pd

def campaign_did(tx, camp_desc, camp_table, campaign, pre_days=28):
    c = camp_desc.set_index("CAMPAIGN").loc[campaign]
    s, e = c.START_DAY, c.END_DAY
    w = tx[(tx.DAY >= s - pre_days) & (tx.DAY <= e)]
    pre = w[w.DAY < s].groupby("household_key").SALES_VALUE.sum() / pre_days
    dur = w[w.DAY >= s].groupby("household_key").SALES_VALUE.sum() / (e - s + 1)
    d = pd.DataFrame({"pre": pre, "dur": dur}).fillna(0)
    d["targeted"] = d.index.isin(camp_table.loc[camp_table.CAMPAIGN == campaign, "household_key"])
    d["decile"] = pd.qcut(d.pre.rank(method="first"), 10, labels=False)     # match on pre-spend
    d["chg"] = d.dur - d.pre
    by = d.groupby(["decile", "targeted"]).chg.mean().unstack()
    weights = d[d.targeted].decile.value_counts(normalize=True)
    did = ((by[True] - by[False]) * weights).sum()
    return round(did, 3), d.targeted.sum()

def redemption_rate(camp_table, redempt, campaign):
    hh = camp_table.loc[camp_table.CAMPAIGN == campaign, "household_key"].nunique()
    red = redempt.loc[redempt.CAMPAIGN == campaign, "household_key"].nunique()
    return round(red / hh * 100, 1)
```

## 6. Excel

| Cell | Formula |
|---|---|
| Incremental per HH per week | `=(Targeted_During-Targeted_Before)-(Control_During-Control_Before)` |
| Total incremental | `=B2*Targeted_HH*Weeks` |
| Incremental GP | `=B3*Margin` |
| Cost | `=Redemptions*Coupon_Value+Fixed_Cost` |
| ROI | `=(B4-B5)/B5` |
| Control share of naive uplift | `=(Control_During-Control_Before)/(Targeted_During-Targeted_Before)` |

## 7. Saudi/GCC notes

- Always keep a **holdout** (5-20% of the target list) in loyalty campaigns; without it ROI cannot be measured.
- Ramadan campaigns: compare to a control in the same weeks; never vs pre-Ramadan weeks only.
- Bank/fintech co-funded offers: include partner funding in the cost line separately.

## 8. Common mistakes

- Comparing redeemers vs non-redeemers (redeemers self-select: they were going to shop anyway).
- No pre-period: differences between groups get credited to the campaign.
- Counting all spend of redeemers as incremental.

## 9. Claude-ready prompt

Skill: [`../skills/promo-effectiveness/SKILL.md`](../skills/promo-effectiveness/SKILL.md).
