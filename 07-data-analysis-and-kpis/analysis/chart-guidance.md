# Chart Guidance for Category Analysis | دليل اختيار الرسوم البيانية

> **ملخص بالعربي:** الرسم الصحيح يجعل القرار واضحًا في ثوانٍ. القاعدة: اختر الرسم حسب السؤال (اتجاه، مقارنة، تفسير تغير، تركيز، علاقة)، رتّب الأعمدة تنازليًا، اكتب العنوان كاستنتاج لا كوصف ("الحليب يفقد الحصة بسبب نقص التوافر" بدل "مبيعات الحليب")، واستخدم لونًا واحدًا للتمييز ورماديًا للباقي. تجنب الدوائر ثلاثية الأبعاد ومقاييس العدادات. الملف فيه جدول اختيار، قواعد تنسيق، وأمثلة كود.

---

## 1. Pick the chart from the question

| Question | Chart | Notes |
|---|---|---|
| How is it trending vs LY? | Line (TY solid, LY dashed) | 13-52 weeks; mark Ramadan/Eid with shaded bands |
| Which items/sub-categories are biggest? | Horizontal bar, sorted descending | Labels readable; top 10 + "others" |
| What explains the change vs LY? | Waterfall | PVM bridge, KPI-tree decomposition, promo P&L |
| How concentrated is the range? | Pareto (bars + cumulative line, 80% reference line) | Use for ABC |
| Share of space vs share of sales | Clustered bar or dot plot (two dots per sub-category) | Gap visible at a glance |
| Is price related to volume? | Scatter with trend line | Elasticity, depth vs NIGP |
| Where are the problem stores? | Heatmap (stores × weeks or stores × KPIs) | Diverging colours around target |
| How do segments compare? | Small multiples (same chart per segment) | Same scale on every panel |
| Status of KPIs | Tiles with value, delta and arrow | Avoid gauges and speedometers |
| Composition (≤ 4 parts) | 100% stacked bar | Pie only for 2-3 parts, never 3-D |
| Basket affinities | Heatmap of lift or network graph | Workshop use |
| Forecast vs actual | Line with shaded confidence band | Show hold-out separately |

## 2. Formatting rules

1. **Title = the finding.** "Greek yogurt is under-ranged: 16% of market, 7% of our SKUs" instead of "Yogurt segments".
2. **One highlight colour**, everything else grey. Red/green only for good/bad and consider colour-blind readers (blue/orange is safer).
3. **Sort** bars by value (unless there is a natural order like weeks or price bands).
4. **Start bar axes at zero.** Line charts may zoom in, with clear axis labels.
5. **Label directly** (end of line, end of bar) instead of legends where possible.
6. **SAR and % together** for changes: "+120k SAR (+8%)".
7. **Show the comparison** (LY, plan, target line) on the same chart.
8. **Footnote the data:** source, period, "synthetic" if applicable, definitions (net of VAT).
9. **Arabic slides:** right-to-left layout; numbers stay left-to-right; check Excel/PowerPoint chart axis direction when switching to Arabic.

## 3. Excel how-to

| Chart | Steps |
|---|---|
| Waterfall | Insert → Charts → Waterfall (Excel 2016+); set the total bars with "Set as total" |
| Pareto | Insert → Statistic chart → Pareto; or bar + cumulative % line on secondary axis |
| TY vs LY line | Two series; format LY as dashed grey |
| Ramadan shading | Add a column = max axis value during Ramadan weeks, else blank; plot as area on secondary axis with light fill |
| Heatmap | Conditional Formatting → Color Scales on a table |
| Tiles | Cells with large font + formula delta + conditional icon (Home → Conditional Formatting → Icon Sets) |

## 4. Python (matplotlib) templates

```python
import matplotlib.pyplot as plt
import pandas as pd

def waterfall(labels, values, title, total_label="Total"):
    cum, bottoms = 0, []
    for v in values:
        bottoms.append(cum if v >= 0 else cum + v)
        cum += v
    colors = ["#2E7D32" if v >= 0 else "#C62828" for v in values]
    fig, ax = plt.subplots(figsize=(8, 4))
    ax.bar(labels, [abs(v) for v in values], bottom=bottoms, color=colors)
    ax.bar([total_label], [cum], color="#455A64")
    for i, v in enumerate(values + [cum]):
        ax.text(i, (bottoms + [0])[i] + abs(v) + max(map(abs, values)) * 0.02, f"{v:+,.0f}", ha="center")
    ax.set_title(title, loc="left", fontweight="bold")
    ax.spines[["top", "right"]].set_visible(False)
    return fig

# PVM bridge from 08-pricing/04-margin-vs-volume.md
fig = waterfall(["Price", "Volume", "Mix"], [1350, 4420, -1020],
                "Oil sales +4,750 SAR: volume-led, shoppers trading to PL (synthetic)", "Change")
fig.savefig("pvm_waterfall.png", dpi=150, bbox_inches="tight")

def pareto(sales: pd.Series, title):
    s = sales.sort_values(ascending=False)
    cum = s.cumsum() / s.sum() * 100
    fig, ax = plt.subplots(figsize=(9, 4))
    ax.bar(range(len(s)), s.values, color="#90A4AE")
    ax2 = ax.twinx()
    ax2.plot(range(len(s)), cum.values, color="#1565C0")
    ax2.axhline(80, ls="--", color="#C62828"); ax2.set_ylim(0, 105)
    ax.set_title(title, loc="left", fontweight="bold")
    return fig
```

## 5. Chart per analysis in this folder

| Analysis | Main chart | Second chart |
|---|---|---|
| Weekly dashboard | KPI tiles + TY/LY line | Exceptions table |
| ABC / tail | Pareto | 3×3 ABC heatmap |
| New products | ROS by week since launch vs target line | Repeat rate bar |
| Basket | Lift heatmap | Pair table |
| RFM | Bar: customers vs value share by segment | Segment transition matrix |
| Forecasting | Actual vs forecast line | WAPE by method bar |
| Promo effectiveness | Waterfall of promo P&L | Scatter depth vs NIGP |
| Elasticity | Scatter E vs margin % | Price-units scatter per SKU |
| Assortment gaps | Dot plot SKU share vs demand share | Price band grid heatmap |
| Store clustering | Scatter of 2 main features coloured by cluster | Profile table |

## 6. Common mistakes

- 3-D pies and doughnuts with 12 slices.
- Dual axes that make unrelated series look correlated.
- Unsorted bars; legends far from data.
- Percent change charts without base values.
- Different scales on small multiples (misleads comparison).
