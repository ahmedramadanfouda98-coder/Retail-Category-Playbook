# Forecasting Basics (Rossmann) | أساسيات التنبؤ بالمبيعات

> **ملخص بالعربي:** التنبؤ الجيد يبدأ بطرق بسيطة نقارن بها أي نموذج متقدم: آخر قيمة، نفس الفترة من الموسم السابق، المتوسط المتحرك، والتنعيم الأسي، ثم انحدار يضيف أثر يوم الأسبوع والعروض. نقيس الدقة بمقياس WAPE (مجموع الأخطاء ÷ مجموع المبيعات) والانحياز (هل نتوقع أكثر أو أقل باستمرار). الملف يطبق ذلك على بيانات Rossmann اليومية وعلى البيانات التجريبية، مع معادلات Excel (FORECAST.ETS) وكود Python، ونصائح لمواسم الخليج مثل رمضان.

---

## 1. Concept note

| Method | Forecast | Good when |
|---|---|---|
| Naive | Last actual | Very stable series; baseline to beat |
| Seasonal naive | Same period last season (last week's same day; last year's same week) | Strong seasonality |
| Moving average (k) | Average of last k periods | Stable level, noisy data |
| Simple exponential smoothing (SES) | `Level = α × actual + (1−α) × previous level` | Level drifts slowly; α 0.1-0.3 |
| Holt-Winters / ETS | Level + trend + season | Seasonal series with trend (Excel `FORECAST.ETS`) |
| Regression with drivers | Day-of-week, promo, holiday, price, Ramadan flags | Known drivers explain much of the variation |

### Accuracy measures

- `WAPE = Σ|actual − forecast| / Σ actual` — robust, weights big items more. **Use this as the main measure.**
- `MAPE = average(|actual − forecast| / actual)` — explodes on small actuals; avoid at SKU-store level.
- `Bias = (Σ forecast − Σ actual) / Σ actual` — positive = over-forecasting (excess stock), negative = under (stock-outs).
- `Forecast accuracy = 1 − WAPE`.

## 2. Worked example (synthetic): weekly units, 6 weeks hold-out

| Week | Actual | Moving avg (4) | Error | Abs error |
|---|---|---|---|---|
| 1 | 1,000 | 1,050 | +50 | 50 |
| 2 | 1,100 | 1,050 | −50 | 50 |
| 3 | 950 | 1,050 | +100 | 100 |
| 4 | 1,200 | 1,050 | −150 | 150 |
| 5 | 1,050 | 1,050 | 0 | 0 |
| 6 | 900 | 1,050 | +150 | 150 |
| **Total** | **6,200** | **6,300** | **+100** | **500** |

WAPE = 500 / 6,200 = **8.1%**; bias = +100 / 6,200 = **+1.6%** (slight over-forecast); accuracy = 91.9%.

### Typical accuracy levels (orientation)

| Level | WAPE |
|---|---|
| Category, chain, week | 5-10% |
| SKU, chain, week | 15-30% |
| SKU, store, week | 30-60% (slow movers worse) |
| SKU, store, day | 50%+ |

This is why replenishment uses safety stock (see [`../../10-inventory/`](../../10-inventory/)).

## 3. Data: Rossmann Store Sales

https://www.kaggle.com/c/rossmann-store-sales — `train.csv`: Store, DayOfWeek, Date, Sales, Customers, Open, Promo, StateHoliday, SchoolHoliday; `store.csv`: StoreType, Assortment, CompetitionDistance, Promo2…

Steps:
1. One store (`Store == 1`), open days only, sorted by date.
2. Hold out the last 42 open days (about 7 weeks: most Rossmann stores close on Sundays, so a week has 6 open days).
3. Fit each method on the training period; forecast the hold-out; compute WAPE/MAPE/bias.
4. Try the regression with DayOfWeek dummies + Promo + trend; compare.

## 4. Python

Runnable: [`../code/python/forecasting_basics.py`](../code/python/forecasting_basics.py)

```bash
python forecasting_basics.py --source rossmann --file train.csv --store 1
python forecasting_basics.py --source synthetic --data ../../data --category Beverages
```

Expected pattern on Rossmann: the regression with day-of-week and promo beats the naive methods clearly, because Rossmann promo days lift sales strongly and Mondays differ from Saturdays. On weekly synthetic data, a moving average may win in a stable period, while seasonal naive suffers from trend: a good lesson that the "best" method depends on the series.

Core accuracy function:

```python
import numpy as np

def accuracy(actual, forecast):
    a, f = np.asarray(actual, float), np.asarray(forecast, float)
    return {"WAPE_%": round(float(np.abs(a - f).sum() / a.sum() * 100), 1),
            "bias_%": round(float((f.sum() - a.sum()) / a.sum() * 100), 1)}

print(accuracy([1000, 1100, 950, 1200, 1050, 900], [1050] * 6))   # WAPE 8.1, bias 1.6
```

## 5. Excel

| Need | Formula |
|---|---|
| Moving average (4) | `=AVERAGE(B2:B5)` and fill down |
| SES | `=$H$1*B3+(1-$H$1)*C2` (α in H1, C2 = first actual) |
| Holt-Winters (Excel 2016+) | `=FORECAST.ETS(A60,$B$2:$B$59,$A$2:$A$59,52,1)` (52 = weekly seasonality) |
| Confidence interval | `=FORECAST.ETS.CONFINT(A60,$B$2:$B$59,$A$2:$A$59,0.95,52)` |
| Detected season length | `=FORECAST.ETS.SEASONALITY($B$2:$B$59,$A$2:$A$59)` |
| WAPE | `=SUMPRODUCT(ABS(B2:B7-C2:C7))/SUM(B2:B7)` |
| Bias | `=(SUM(C2:C7)-SUM(B2:B7))/SUM(B2:B7)` |

Data → Forecast Sheet builds an ETS chart with bounds in two clicks; good for a quick visual.

## 6. Saudi/GCC adaptations

- **Ramadan and Eid move ~11 days each year:** weekly seasonality at lag 52 puts the peak in the wrong week. Add Hijri-based flags (Ramadan week 1-4, last 10 nights, Eid week, pre-Ramadan stock-up) as regressors, or build the seasonal profile on the Hijri calendar.
- **Salary day** (around the 27th in KSA): add a "days since payday" or "payday week" flag.
- **Weekends:** Friday-Saturday in KSA (UAE moved to Saturday-Sunday in 2022): day-of-week effects differ by country.
- **Summer travel:** July-August footfall drops in many neighborhoods; tourist areas (Makkah, Madinah during Hajj/Umrah peaks) rise.
- **White Friday / 11.11:** treat as promo events, not seasonality.

## 7. Chart guidance

- Line chart: actual (solid) vs each forecast (dashed) over the hold-out.
- Bar chart of WAPE by method; annotate bias.
- Forecast error by week as a bar chart around zero: shows bias drift.

## 8. Common mistakes

- Evaluating on the training data (always hold out the most recent period).
- Forecasting sales that were limited by stock-outs: actuals understate demand; flag or adjust OOS periods.
- Using MAPE on slow movers.
- Ignoring bias: a WAPE of 15% with +12% bias means systematic overstock.
- Copying last year's Ramadan week numbers.

## 9. Claude-ready prompt

Skill: [`../skills/forecasting-basics/SKILL.md`](../skills/forecasting-basics/SKILL.md).
