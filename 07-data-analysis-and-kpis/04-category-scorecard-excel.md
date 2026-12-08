# Category Scorecard in Excel | بطاقة أداء الفئة في Excel

> **ملخص بالعربي:** ملف Excel جاهز (`templates/category-scorecard.xlsx`) ببيانات تجريبية ومعادلات حية: تختار السنة والأسبوع في الخلايا الصفراء، فتتحدث كل المؤشرات تلقائيًا (المبيعات مقابل الأسبوع الماضي والعام الماضي والخطة، الهامش، الوحدات، نسبة العروض، التوافر، أيام التغطية، المبيعات منذ بداية السنة، والحصة). ورقة SKU_ABC تصنف كل صنف ABC بالمبيعات والربح خلال 52 أسبوعًا. الملف يشرح هيكل الأوراق، كل معادلة، وكيف تستبدل البيانات ببياناتك.

---

## 1. The file

[`templates/category-scorecard.xlsx`](templates/category-scorecard.xlsx) is built by [`code/python/build_scorecard_xlsx.py`](code/python/build_scorecard_xlsx.py) from the **synthetic** dataset. Open it, change `Scorecard!B2` (year) and `B3` (week), and everything recalculates.

| Sheet | Content | Replace with your data? |
|---|---|---|
| README | How to use | - |
| Data | One row per SKU per week: Year, Week, WeekKey, Category, SubCategory, SKU, Units, Sales, Cost, GP, PromoSales, OnHandUnits, OnHandCost, OOSStoreWeeks, StoreWeeks | Yes: paste below the header, keep column order; copy the WeekKey and GP formulas down |
| Plan | Year, Week, WeekKey, Category, PlanSales, PlanGP | Yes |
| Scorecard | KPI table by category, TW vs LW, LY, plan, YTD | No (formulas) |
| SKU_ABC | 52-week ABC by sales and GP, ROS, status | No (formulas) |

## 2. Scorecard layout and formulas

Key cells: `E2` TW key `=B2*100+B3`; `E3` LW key `=IF(B3=1,(B2-1)*100+52,B2*100+B3-1)`; `E4` LY key `=(B2-1)*100+B3`; `H2` YTD start `=B2*100+1`; `H3` LY YTD start; `H4` 4-week window start.

| Column | KPI | Formula (row 7, category in A7) |
|---|---|---|
| B | Sales TW | `=SUMIFS(Data!$H:$H,Data!$D:$D,$A7,Data!$C:$C,$E$2)` |
| C | Sales LW | same with `$E$3` |
| D | vs LW % | `=IFERROR(B7/C7-1,"")` |
| E | Sales LY | same with `$E$4` |
| F | vs LY % | `=IFERROR(B7/E7-1,"")` |
| G | Plan | `=SUMIFS(Plan!$E:$E,Plan!$D:$D,$A7,Plan!$C:$C,$E$2)` |
| H | vs Plan % | `=IFERROR(B7/G7-1,"")` |
| I | GP TW | `=SUMIFS(Data!$J:$J,Data!$D:$D,$A7,Data!$C:$C,$E$2)` |
| J | GM % TW | `=IFERROR(I7/B7,"")` |
| K | GM % LY | `=IFERROR(SUMIFS(Data!$J:$J,...,$E$4)/E7,"")` |
| L | GM pts vs LY | `=IFERROR((J7-K7)*100,"")` |
| M | Units TW | `=SUMIFS(Data!$G:$G,...,$E$2)` |
| N | Promo share % | `=IFERROR(SUMIFS(Data!$K:$K,...,$E$2)/B7,"")` |
| O | In-stock % | `=IFERROR(1-SUMIFS(Data!$N:$N,...,$E$2)/SUMIFS(Data!$O:$O,...,$E$2),"")` |
| P | Days of cover | `=IFERROR(SUMIFS(Data!$L:$L,...,$E$2)/(SUMIFS(Data!$G:$G,Data!$D:$D,$A7,Data!$C:$C,">="&$H$4,Data!$C:$C,"<="&$E$2)/28),"")` |
| Q | Sales YTD | `=SUMIFS(Data!$H:$H,Data!$D:$D,$A7,Data!$C:$C,">="&$H$2,Data!$C:$C,"<="&$E$2)` |
| R | YTD vs LY % | `=IFERROR(Q7/SUMIFS(Data!$H:$H,Data!$D:$D,$A7,Data!$C:$C,">="&$H$3,Data!$C:$C,"<="&$E$4)-1,"")` |
| S | Share of total % | `=IFERROR(B7/SUM($B$7:$B$9),"")` |

(The file uses bounded ranges such as `Data!$H$2:$H$4298` for speed; whole-column references work too but are slower.)

Conditional formatting: red/green on vs LW, vs LY, vs plan; red when in-stock < 95%.

### Check against Python and SQL

For synthetic year 2026, week 20 (seed 42), the workbook, [`code/python/kpi_scorecard.py`](code/python/kpi_scorecard.py) and query Q1 in [`code/sql/kpi_queries.sql`](code/sql/kpi_queries.sql) give the same results, e.g. Dairy: sales 331,638 SAR, +17.3% vs LW, +38.5% vs LY, +31.9% vs plan, GM 25.0%, in-stock 98.3%. (Most of Dairy's +38.5% vs LY comes from SKUs launched during synthetic year 2: a reminder to separate like-for-like range from new items, and to check the Ramadan position of both weeks, before reading growth.)

## 3. SKU_ABC sheet

| Column | Formula idea |
|---|---|
| Sales/GP/Units/Store-weeks 52w | `SUMIFS` with `WeekKey` between window start (`B2`) and end (`B1`) |
| ROS | `=Units/StoreWeeks` |
| Cum share (no sorting needed) | `=(SUMIFS(Sales,Cat,cat,Sales,">"&own)+own)/SUMIFS(Sales,Cat,cat)` |
| ABC | `=IF(cum-own/total<0.8,"A",IF(cum-own/total<0.95,"B","C"))` |
| Status | No sales in window → "new or delisted"; CC → "delist candidate"; AC → "fix margin"; CA → "profit niche: protect" |

## 4. Extending the scorecard

| Add | How |
|---|---|
| Sub-category level | Add `SubCategory` criteria to each SUMIFS; one block per category |
| Store clusters | Add a `Cluster` column to Data (lookup from a store table) and a criteria cell |
| Price index | Add a `PriceChecks` sheet; weighted index with SUMPRODUCT (see `kpi-library.md` #17) |
| Penetration / frequency | Needs basket data: compute in Power Query (Group By customer) or Python, paste results into a `Shopper` sheet |
| Supplier service | Add `PO_Lines` sheet; fill rate `=SUMIFS(Delivered)/SUMIFS(Ordered)` per supplier |
| Hijri-aligned LY | Add a calendar table and an `LYKeyHijri` column; use it instead of `$E$4` in event weeks |

## 5. Building it from scratch (if you prefer)

1. Insert → Table on your data (name it `Data`); add `WeekKey = Year*100+Week`.
2. Make a small input block (Year, Week) and the four keys.
3. Write the Sales TW `SUMIFS` once with mixed references (`$A7`, `$E$2`), copy right/down, change only the key cell.
4. Add IFERROR around every ratio.
5. Freeze panes, format %, add conditional formatting, protect formula cells (Review → Protect Sheet) and leave inputs unlocked.

## 6. Common mistakes

- Whole-column SUMIFS on 1M+ rows: slow. Use tables or bounded ranges; or aggregate in Power Query first.
- Week 1 "last week" pointing to week 0: use the IF in `E3`.
- Mixing VAT-inclusive and net sales in one sheet.
- Hard-coding category names in formulas instead of referencing column A.

## 7. Claude-ready prompt

Use the skill [`skills/kpi-scorecard/SKILL.md`](skills/kpi-scorecard/SKILL.md) and attach the Data sheet as CSV.
