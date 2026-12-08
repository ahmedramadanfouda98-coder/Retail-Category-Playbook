# Weekly & Monthly Dashboard Design | تصميم لوحة المتابعة الأسبوعية والشهرية

> **ملخص بالعربي:** لوحة المتابعة الجيدة تجيب على ثلاثة أسئلة في دقيقة: كيف أدّينا (مقابل الأسبوع الماضي والعام الماضي والخطة)؟ لماذا (السعر، الحجم، المزيج، التوافر، العروض)؟ وماذا نفعل (قائمة استثناءات بمسؤول)؟ الملف يشرح هيكل اللوحة، المؤشرات لكل جمهور، أعمدة المقارنة، قواعد الألوان، معادلات Excel وPower Query وDAX، وكيف تقارن رمضان هذا العام برمضان العام الماضي رغم اختلاف الأسابيع.

---

## 1. Design principles

1. **One page per audience.** Management: 6-8 KPIs. Category manager: KPIs + SKU exceptions. Buyer/supplier: supplier view.
2. **Same layout every week.** People learn where to look.
3. **Comparisons, not raw numbers.** Every number has at least one reference: LW, LY, plan.
4. **Exceptions drive action.** The bottom of the page is a list of SKUs/stores breaking a rule, with an owner.
5. **Definitions frozen.** Net sales, LFL rules, week calendar documented ([`kpi-library.md`](kpi-library.md)).

## 2. Layout (weekly category dashboard)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Category: Dairy   Week 20 / 2026 (Thu-Wed)   Data to: 2026-05-20         │
├────────────┬────────────┬────────────┬────────────┬────────────┬─────────┤
│ Sales      │ GP         │ GM %       │ In-stock % │ Price idx  │ Promo % │  ← KPI tiles
│ 331.6k     │ 82.9k      │ 25.0%      │ 98.3%      │ 100.4      │ 38.1%   │     value + vs LY
│ +38.5% LY  │ +17.2% LY  │ −3.8 pts   │ +0.4 pts   │ +0.6       │ +9 pts  │     arrow + colour
├────────────┴────────────┴────────────┴────────────┴────────────┴─────────┤
│ Trend: 13-week sales TY vs LY (Hijri-aligned option)    │ Sub-category table │
│  (line chart)                                            │ TW, vs LW, vs LY,  │
│                                                          │ vs plan, GM%       │
├──────────────────────────────────────────────────────────┴───────────────┤
│ Drivers: PVM bridge vs LY │ Penetration / frequency / spend per trip      │
├──────────────────────────────────────────────────────────────────────────┤
│ EXCEPTIONS (top 10 each): OOS A-items │ Biggest losers vs LY │ Promo ROI <1 │
│ Days of cover > 35 │ Price index breaches │ New items behind target         │
│ Each row: SKU, issue, number, owner, action, due                          │
└──────────────────────────────────────────────────────────────────────────┘
```

## 3. KPIs by audience

| Audience | Weekly | Monthly / quarterly |
|---|---|---|
| Management | Sales vs LY & plan, GP, GM %, in-stock %, price index | + market share, GMROI, penetration, PL share |
| Category manager | All above + promo share & ROI, top/bottom SKUs, new items, days of cover | + range health (ABC, tail), space productivity, supplier scorecards |
| Buyer | Fill rate, OTIF, cost changes, promo funding received | + supplier income vs plan, terms compliance |
| Inventory/replenishment | In-stock, days of cover, aged stock, forecast accuracy, open POs | + stock turn, shrink, waste |
| Marketing | Promo uplift and ROI, penetration, new customers, retail media | + RFM segment movements, campaign DiD results |
| Supplier (shared view) | Their sales, share of category, in-stock, promo results | + JBP scorecard |

## 4. Comparison columns and formulas

| Column | Meaning | Excel (SUMIFS on table `Data`, key cells TW/LW/LY in `$E$2:$E$4`) |
|---|---|---|
| TW | This week | `=SUMIFS(Data[Sales],Data[Category],$A7,Data[WeekKey],$E$2)` |
| LW | Last week | key `=IF(Week=1,(Year-1)*100+52,Year*100+Week-1)` |
| vs LW % | | `=IFERROR(B7/C7-1,"")` |
| LY | Same week last year | key `=(Year-1)*100+Week` |
| vs LY % | | `=IFERROR(B7/E7-1,"")` |
| Plan | | `=SUMIFS(Plan[PlanSales],Plan[Category],$A7,Plan[WeekKey],$E$2)` |
| vs Plan % | | `=IFERROR(B7/G7-1,"")` |
| YTD | Year to date | `=SUMIFS(Data[Sales],Data[Category],$A7,Data[WeekKey],">="&Year*100+1,Data[WeekKey],"<="&$E$2)` |
| L4W | Last 4 weeks (smooths noise) | `=SUMIFS(...,Data[WeekKey],">="&L4Wstart,Data[WeekKey],"<="&$E$2)` |
| GM pts vs LY | Margin change in points | `=(GM_TW-GM_LY)*100` |

All of these are live in [`templates/category-scorecard.xlsx`](templates/category-scorecard.xlsx).

### Traffic-light rules (set once, document)

| KPI | Green | Amber | Red |
|---|---|---|---|
| Sales vs LY / plan | ≥ 0% | −5% to 0% | < −5% |
| GM pts vs LY | ≥ 0 | −1 to 0 | < −1 |
| In-stock % | ≥ 97% | 95-97% | < 95% |
| Price index (KVIs) | ≤ 100 | 100-102 | > 102 |
| Days of cover | 7-28 | 28-35 | > 35 or < 5 |
| Promo ROI | ≥ 1.0 | 0.5-1.0 | < 0.5 |

Excel conditional formatting: Home → Conditional Formatting → New rule → "Format only cells that contain" → cell value < −0.05 → red fill.

---

## 5. Retail calendars and the Ramadan problem

- **Retail week:** many GCC retailers run Thursday-Wednesday or Saturday-Friday weeks around the weekend (Friday-Saturday in KSA). Fix one definition; ISO weeks (`=ISOWEEKNUM()`) are simple but split weekends differently.
- **LY comparison:** "same week LY" compares Ramadan week 2 this year with a non-Ramadan week last year (Ramadan moves ~11 days earlier each year). Add a **Hijri-aligned LY** column for event periods:
  1. Keep a calendar table: `Date | RetailWeek | HijriMonth | HijriDay | EventFlag`.
  2. Hijri-aligned LY sales for a week = LY sales for the dates with the same Hijri month/day.
  3. In Excel 365 you can convert Gregorian to Hijri display with format code `[$-,B2]dd/mm/yyyy` (Hijri calendar display) or keep a lookup table from an official calendar (Umm al-Qura).
- **Salary week effect:** compare month-to-date with the same number of days after payday, or use full months.

---

## 6. Power Query and Power BI snippets

**Power Query (M): add WeekKey and LY key**

```m
let
    Source = Csv.Document(File.Contents("C:\data\sales_weekly.csv"),[Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),
    Promoted = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    Typed = Table.TransformColumnTypes(Promoted,{{"year", Int64.Type},{"week", Int64.Type},{"sales_net", type number},{"cost", type number},{"units", Int64.Type}}),
    AddKey = Table.AddColumn(Typed, "WeekKey", each [year]*100+[week], Int64.Type),
    AddLYKey = Table.AddColumn(AddKey, "LYKey", each ([year]-1)*100+[week], Int64.Type),
    AddGP = Table.AddColumn(AddLYKey, "GP", each [sales_net]-[cost], type number)
in
    AddGP
```

**DAX measures (Power BI, with a proper Date table marked as date table)**

```dax
Sales := SUM ( Sales[sales_net] )
GP := SUM ( Sales[sales_net] ) - SUM ( Sales[cost] )
GM % := DIVIDE ( [GP], [Sales] )
Sales LY := CALCULATE ( [Sales], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )
Sales vs LY % := DIVIDE ( [Sales] - [Sales LY], [Sales LY] )
Sales LW := CALCULATE ( [Sales], DATEADD ( 'Date'[Date], -7, DAY ) )
Sales YTD := TOTALYTD ( [Sales], 'Date'[Date] )
Promo Share := DIVIDE ( CALCULATE ( [Sales], Sales[promo_flag] = 1 ), [Sales] )
In-stock % := 1 - AVERAGE ( Sales[oos_flag] )
Sales Hijri LY :=
    VAR CurHijri = SELECTEDVALUE ( 'Date'[HijriMonthDayKey] )
    RETURN CALCULATE ( [Sales], REMOVEFILTERS ( 'Date' ),
                       'Date'[HijriYear] = SELECTEDVALUE ( 'Date'[HijriYear] ) - 1,
                       'Date'[HijriMonthDayKey] IN VALUES ( 'Date'[HijriMonthDayKey] ) )
```

(`HijriMonthDayKey` = Hijri month × 100 + Hijri day, from your calendar table.)

---

## 7. Chart choices (summary; full guide in [`analysis/chart-guidance.md`](analysis/chart-guidance.md))

| Question | Chart |
|---|---|
| Trend TY vs LY | Line chart, 13-52 weeks, LY dashed |
| Why did sales change? | Waterfall (PVM bridge or KPI tree decomposition) |
| Which sub-category drives the change? | Horizontal bar of SAR change vs LY, sorted |
| Range concentration | Pareto curve |
| Space vs sales | Clustered bar (share of space vs share of sales) |
| Promo effectiveness | Scatter depth vs NIGP |
| KPI status | Tiles with value, delta and colour; avoid gauges |

## 8. Examples by retail type

| Type | Extra tiles / views |
|---|---|
| Grocery | Fresh waste %, KVI index, Ramadan readiness countdown |
| Pharmacy | Rx vs front-shop split, PL share, expiry-risk stock |
| Electronics | Attach rate, warranty penetration, online vs store, model lifecycle stage |
| Fashion | Sell-through vs plan curve, weeks of cover by option, markdown % |
| DIY | Trade vs retail customers, project basket value, seasonal sell-through |

## 9. Common mistakes

- 40 KPIs on one page; nobody reads it.
- vs LY only, no plan; or vs plan only, so a weak plan hides decline.
- Percentages without SAR (a +50% on 2,000 SAR looks like a win).
- Comparing Ramadan with a non-Ramadan LY week without a note.
- No exceptions list: the dashboard becomes reporting, not management.

## 10. Claude-ready prompt

See [`skills/kpi-scorecard/SKILL.md`](skills/kpi-scorecard/SKILL.md). Short version:

```
I uploaded weekly SKU sales [year, week, category, sku, units, sales_net,
cost, promo_flag, oos_flag, on_hand_units] and plan [year, week, category,
plan_sales]. Build a weekly dashboard for year Y week W: KPI tiles with vs LW,
vs LY, vs plan; sub-category table; top 10 exceptions (OOS A-items, biggest
SAR losers vs LY, days of cover > 35, promo share > 40%); 5-line commentary
with actions and owners. Flag if LY week falls in a different Ramadan
position.
```
