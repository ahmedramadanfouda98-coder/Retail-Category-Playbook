# Hijri-Aligned Analysis | التحليل المربوط بالتقويم الهجري

> **ملخص بالعربي:** مقارنة أسبوع هذا العام بنفس الأسبوع الميلادي من العام الماضي تعطي نتائج خاطئة في المواسم الهجرية، لأن رمضان يتقدم 11 يومًا تقريبًا كل سنة. الحل: جدول تقويم يحتوي لكل يوم اسم الحدث ورقم اليوم داخل الحدث (مثلًا: رمضان اليوم 5)، ثم نقارن نفس الحدث ونفس اليوم. في المثال الوهمي: المقارنة الميلادية أظهرت نمو +25.8% في رمضان، بينما المقارنة الصحيحة +3.5% فقط، وأظهرت انخفاضًا وهميًا −40% بعد رمضان.

## 1. The problem

Ramadan 2025 began on 1 March; Ramadan 2026 began on 18 February. Comparing ISO/calendar week n with week n last year:
- Weeks that are Ramadan this year but not last year show fake growth.
- Weeks that were Ramadan last year but not this year show fake decline.
- Total-period comparisons are fine only if the period covers the whole event in both years.

## 2. Worked example (synthetic beverages, weekly)

The synthetic data puts Ramadan in weeks 9-13 in 2025 and weeks 7-11 in 2026, so aligned LY for TY week n = LY week n + 2 around the event.

| TY week (2026) | TY sales | LY same week | Naive YoY | LY aligned | Aligned YoY |
|---|---|---|---|---|---|
| 6 | 138,959 | 152,212 | −8.7% | 139,831 | −0.6% |
| 7 (R1) | 231,771 | 143,046 | **+62.0%** | 232,309 | −0.2% |
| 8 (R2) | 247,824 | 139,831 | **+77.2%** | 226,879 | +9.2% |
| 9 (R3) | 238,851 | 232,309 | +2.8% | 216,672 | +10.2% |
| 10 (R4) | 236,265 | 226,879 | +4.1% | 239,517 | −1.4% |
| 11 (R5) | 251,009 | 216,672 | +15.8% | 249,579 | +0.6% |
| 12 | 145,188 | 239,517 | **−39.4%** | 143,781 | +1.0% |
| 13 | 146,994 | 249,579 | **−41.1%** | 144,357 | +1.8% |

- Ramadan block (weeks 7-11): naive **+25.8%**, aligned **+3.5%**.
- Weeks 12-13: naive −40.3%, aligned about +1.4%.

A buyer reading the naive table would celebrate in February and panic in March. Both reactions would be wrong.

## 3. Build the event calendar

Daily table, one row per date:

| Column | Example |
|---|---|
| date | 2026-02-25 |
| hijri_year, hijri_month, hijri_day | 1447, 9, 8 |
| event | ramadan |
| event_day | 8 |
| event_hijri_year | 1447 |
| fixed_event | founding_day (22 Feb), national_day (23 Sep) |
| salary_week | True for 25th-2nd |

Generate it with [`code/build_event_calendar.py`](code/build_event_calendar.py):

```bash
pip install hijridate     # optional; the script has an embedded table for 1446-1451 AH
python code/build_event_calendar.py --start 2025-01-01 --end 2027-12-31 --out event_calendar.csv
```

**Design choices:**
- Last 10 nights are numbered 1-10 counting toward Eid, so a 29-day Ramadan and a 30-day Ramadan align on "days before Eid".
- Fixed Gregorian events sit in their own column because they can fall inside Ramadan (Founding Day 2026-2028).
- Events are keyed by Hijri year. In 2030 two Ramadans start (5 Jan and around 26 Dec), so Gregorian-year keys would break.

## 4. Compare with aligned LY

**Python:**

```python
import pandas as pd
from build_event_calendar import build, hijri_ly_map   # run from 13-seasonality-gcc/code or add it to sys.path

cal = build("2025-01-01", "2027-12-31")
m = hijri_ly_map(cal)                    # event, event_hijri_year, event_day, date_ty, date_ly
daily = pd.read_csv("daily_sales.csv", parse_dates=["date"])   # date, category, sales_net
daily["date"] = daily["date"].dt.date
ty = m.merge(daily, left_on="date_ty", right_on="date")
ly = m.merge(daily, left_on="date_ly", right_on="date")
cmp = (ty.groupby(["category", "event", "event_hijri_year"])["sales_net"].sum().rename("ty").to_frame()
       .join(ly.groupby(["category", "event", "event_hijri_year"])["sales_net"].sum().rename("ly")))
cmp["yoy_aligned"] = cmp["ty"] / cmp["ly"] - 1
```

For normal (non-event) days, compare the same weekday 364 days earlier, which keeps the weekday mix (Thursday/Friday) equal.

**SQL** (calendar loaded as `event_calendar`, daily sales as `daily_sales`):

```sql
WITH ty AS (
  SELECT c.event, c.event_day, c.event_hijri_year, d.category, SUM(d.sales_net) AS sales
  FROM daily_sales d JOIN event_calendar c ON c.date = d.date
  WHERE c.event <> 'normal'
  GROUP BY 1, 2, 3, 4)
SELECT t.category, t.event, t.event_hijri_year,
       SUM(t.sales) AS ty_sales, SUM(l.sales) AS ly_sales,
       ROUND(100.0 * (SUM(t.sales) - SUM(l.sales)) / SUM(l.sales), 1) AS yoy_aligned_pct
FROM ty t
JOIN ty l ON l.event = t.event AND l.event_day = t.event_day
         AND l.category = t.category AND l.event_hijri_year = t.event_hijri_year - 1
GROUP BY 1, 2, 3
ORDER BY 1, 2, 3;
```

The inner join keeps only event days that exist in both years (e.g. drops Ramadan day 30 when LY had 29 days). Report how many days matched.

**Excel:**
1. Add the calendar as a table `Cal` with a key column `=[@event]&"|"&[@event_day]&"|"&[@event_hijri_year]`.
2. In the sales table, look up the TY key with `XLOOKUP(date, Cal[date], Cal[key])`.
3. Build the LY key with `event|day|(year−1)`, then find the LY date with `XLOOKUP(LYkey, Cal[key], Cal[date])` and LY sales with `SUMIFS(Sales[sales_net], Sales[date], LYdate, Sales[category], cat)`.
4. In Power BI, model the calendar as a date dimension with these columns and write a `Sales LY Aligned` measure. The DAX pattern is in [`../07-data-analysis-and-kpis/01-dashboard-design.md`](../07-data-analysis-and-kpis/01-dashboard-design.md).

## 5. Weekly reporting without daily data

If you only have weekly data:
1. Tag each week with the share of its days in each event (e.g. a week with 3 Ramadan days = 0.43 Ramadan).
2. Compare event blocks as wholes: all Ramadan weeks TY vs all Ramadan weeks LY, adjusted by day counts.
3. In weekly dashboards, add a "LY aligned" column computed as above, and keep the naive column only with a warning symbol during event periods.

## 6. Common mistakes

1. Using ISO week LY around Ramadan/Eid.
2. Aligning on Hijri dates for normal days. Use same weekday 364 days ago instead (Hijri months have no weekday logic).
3. Ignoring 29- vs 30-day months.
4. Forgetting fixed events that moved into or out of an event (Founding Day inside Ramadan in 2026 but not in 2025).
5. Not updating the calendar after official moon-sighting announcements.

## 7. Claude prompt

```
I uploaded daily sales [date, category, store_id, sales_net] for 2 years.
Build an event calendar with Umm al-Qura dates (pre-Ramadan 21 days,
Ramadan, last 10 nights numbered toward Eid, Eid al-Fitr 4 days, post-Eid 7
days, Hajj, Eid al-Adha 4 days) keyed by Hijri year and event day. Compare TY
vs LY on the same event day, and normal days vs the same weekday 364 days
ago. Show naive vs aligned growth by category and event, the number of days
matched, and explain the biggest differences.
```
