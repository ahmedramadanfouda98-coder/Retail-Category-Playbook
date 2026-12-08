# KPI Library | مكتبة مؤشرات الأداء

> **ملخص بالعربي:** هذا الملف مرجع لكل مؤشر أداء يحتاجه مدير الفئة والمشتريات والمخزون والتسويق: التعريف، المعادلة الدقيقة، معادلة Excel، مثال محلول بالأرقام، كيف تقرأ النتيجة، النطاق الصحي التقريبي، وماذا تفعل عندما يكون المؤشر سيئًا. المؤشرات: نمو المبيعات، الحصة، هامش الربح، العائد على المخزون GMROI، الربح والمبيعات لكل متر مربع، نسبة الاختراق، حجم السلة، تكرار الشراء، نسبة التوافر، أيام التغطية، دوران المخزون، نسبة البيع، المخزون المتقادم، زيادة العروض، عائد العروض، مؤشر السعر، نسبة التوريد الكامل، والتسليم في الموعد. النطاقات الصحية إرشادية فقط، والأفضل أن تبنيها من تاريخك.

**How to read the "healthy range":** indicative orientation for GCC retail formats, based on general industry experience and synthetic examples. It is **not** a benchmark from any company. Build your own targets from your history (e.g. your top-quartile stores).

Conventions: Sales = net of VAT. GP = Sales − COGS. Inventory valued at cost. Excel references assume a weekly table `Data` with columns named as in [`templates/category-scorecard.xlsx`](templates/category-scorecard.xlsx).

How the KPIs connect: [`kpi-tree.md`](kpi-tree.md).

---

## Index

| # | KPI | Family |
|---|---|---|
| 1 | Sales growth (vs LY, LFL, vs plan) | Sales |
| 2 | Share of category / market share | Sales |
| 3 | Gross margin % | Profit |
| 4 | GMROI | Profit / inventory |
| 5 | Gross margin per sqm | Space |
| 6 | Sales per sqm | Space |
| 7 | Penetration | Shopper |
| 8 | Basket size (value and items) | Shopper |
| 9 | Purchase frequency | Shopper |
| 10 | In-stock % / on-shelf availability | Availability |
| 11 | Days of cover | Inventory |
| 12 | Stock turn | Inventory |
| 13 | Sell-through % | Inventory |
| 14 | Aged stock % | Inventory |
| 15 | Promo uplift % | Promotion |
| 16 | Promo ROI | Promotion |
| 17 | Price index | Price |
| 18 | Fill rate | Supplier |
| 19 | On-time delivery / OTIF | Supplier |
| 20-26 | Supporting: shrink %, waste %, markdown %, forecast accuracy, ROS, ASP, supplier income % | Various |

---

## 1. Sales growth | نمو المبيعات

- **Definition:** % change in sales vs a comparison period.
- **Formulas:**
  - vs LY: `Sales TY / Sales LY − 1`
  - Like-for-like (LFL): same calculation using only stores open in both periods (and not refurbished/closed).
  - vs plan: `Sales / Plan − 1`
- **Excel:** `=SUMIFS(Data[Sales],Data[Category],A2,Data[WeekKey],TW)/SUMIFS(Data[Sales],Data[Category],A2,Data[WeekKey],LY)-1`
- **Worked example (synthetic):** TY 1,150,000 SAR vs LY 1,000,000 → **+15.0%**. Two new stores added 70,000; LFL TY 1,080,000 → **+8.0%**.
- **Interpretation:** compare with total store growth and market growth. Category +8% while store +10% = losing share inside your own store.
- **Healthy range:** at or above market growth; LFL ≥ inflation (otherwise volume is falling).
- **When bad:** decompose with a PVM bridge ([`../08-pricing/04-margin-vs-volume.md`](../08-pricing/04-margin-vs-volume.md)); check penetration vs frequency vs basket; check in-stock and price index; check Ramadan/Eid calendar shift vs LY.

## 2. Share of category / market share | الحصة

- **Definitions:**
  - Brand (or supplier) share of category: `Brand sales / Category sales`
  - Category share of store: `Category sales / Store sales`
  - Market share: `Our category sales / Market category sales` (market data from a panel provider)
  - Fair share index: `Brand share in our store / Brand share in market × 100`
- **Excel:** `=SUMIFS(Data[Sales],Data[Brand],"Brand A",Data[Category],"Dairy")/SUMIFS(Data[Sales],Data[Category],"Dairy")`
- **Worked example:** Brand A 240,000 / dairy 1,200,000 = **20.0%**. Brand A market share 25% → fair share index **80**: under-trading in our stores.
- **Interpretation:** share is relative; it shows wins/losses net of seasonality and inflation.
- **Healthy range:** market share flat or rising; PL share of category rising towards target (e.g. 15-30% in staple grocery categories in GCC hypermarkets; PL is less developed in GCC than in Europe).
- **When bad:** price index, range gaps (CDT), availability, promo calendar vs competitor; for brands, joint business plan actions.

## 3. Gross margin % | نسبة هامش الربح الإجمالي

- **Definition:** profit after cost of goods as % of net sales.
- **Formula:** `(Sales − COGS) / Sales`. "Front margin" uses invoice cost; "net-net margin" also adds supplier income (rebates, promo funding, listing fees).
- **Excel:** `=(SUM(Data[Sales])-SUM(Data[Cost]))/SUM(Data[Sales])`
- **Worked example:** Sales 500,000; COGS 375,000 → GP 125,000 → **25.0%**. Supplier rebates 15,000 → net-net margin **28.0%**.
- **Interpretation:** % alone misleads; a low-% high-volume category can earn more GP SAR. Look at GM % **and** GP SAR, and the margin mix (PL share, promo share).
- **Healthy range (front margin, indicative):** grocery 18-28%; fresh 25-35% before waste; pharmacy front shop 28-40%; electronics 8-18% (+ services/attach); fashion maintained margin 45-55%; DIY 30-40%.
- **When bad:** check promo share (too high?), mix shift to low-margin items, cost increases not passed, shrink/waste, PL share, supplier terms.

## 4. GMROI | العائد على الاستثمار في المخزون

- **Definition:** gross margin earned per SAR of average inventory at cost, per year.
- **Formula:** `Annual GP / Average inventory at cost`. Identity: `GMROI = GM% / (1 − GM%) × Stock turn (at cost)`.
- **Excel:** `=SUM(GP_52w)/AVERAGE(InventoryCost_weekly_52)`
- **Worked example:** annual GP 1,200,000; average inventory at cost 300,000 → **4.0**. Check: GM% 25%, COGS 3,600,000, turn 12 → 0.25/0.75 × 12 = 4.0 ✓.
- **Interpretation:** < 1 means the stock earns less than it costs to hold. Compare categories with similar sales but different stock needs.
- **Healthy range (indicative):** grocery ambient 3-6; fresh 8+; pharmacy 2-3.5; electronics 1-2.5 (plus services); fashion 2.5-5; DIY 1.5-3.
- **When bad:** cut slow movers and dead stock; lower safety stock on C items; negotiate shorter lead times or consignment; fix margin.

## 5. Gross margin per sqm | الربح لكل متر مربع

- **Definition:** GP generated per square meter of selling space allocated to the category, per year (or week). Linear-meter version for shelves.
- **Formula:** `Annual GP / Category selling space (sqm)`
- **Excel:** `=SUMIFS(Data[GP],Data[Category],A2,Data[Year],2026)/SUMIFS(Space[sqm],Space[Category],A2)`
- **Worked example:** GP 1,200,000 SAR/yr on 400 sqm → **3,000 SAR/sqm/yr**.
- **Interpretation:** the best single space-productivity measure. Use it in space allocation and range reviews.
- **Healthy range:** compare to the store average and top-quartile stores; a category consistently < 70% of store average GP/sqm should give up space unless its role (Destination traffic) justifies it.
- **When bad:** reduce space, rationalize range, move to a lower-traffic zone, improve margin mix.

## 6. Sales per sqm | المبيعات لكل متر مربع

- **Formula:** `Sales / Selling space (sqm)` per year or week.
- **Worked example:** 4,800,000 / 400 = **12,000 SAR/sqm/yr**.
- **Interpretation:** productivity of space for traffic and volume; pair with GP/sqm.
- **Healthy range:** vs store and chain averages by format; hypermarket non-food usually far below food.
- **When bad:** same as #5, plus check visibility (location, adjacency) and availability.

## 7. Penetration | نسبة الاختراق

- **Definition:** % of shoppers (households or loyalty members) who bought the category/brand at least once in the period. Basket penetration = % of baskets containing it.
- **Formula:** `Category buyers / Total active customers`; `Baskets with category / Total baskets`
- **Excel (loyalty table):** `=COUNTA(UNIQUE(FILTER(B_Customer,B_Category="Baby care")))/COUNTA(UNIQUE(B_Customer))`
- **Worked example:** 3,600 of 12,000 active members bought baby care in 13 weeks → **30%**.
- **Interpretation:** growth via more buyers is the most durable growth. Compare to the share of members with a relevant need (e.g. families with kids < 3).
- **Healthy range:** trend up; Destination categories should have penetration ≥ market panel penetration.
- **When bad:** awareness (retail media, flyer), range relevance (CDT gaps, nationality-specific items), price image, trial mechanics (sampling, coupons for non-buyers).

## 8. Basket size | حجم السلة

- **Definitions:** average basket value = `Sales / Number of baskets`; items per basket = `Units / Baskets`; category spend per trip = `Category sales / Baskets containing the category`.
- **Worked example:** 2,500,000 SAR / 50,000 baskets = **50 SAR**; 210,000 items / 50,000 = **4.2 items**.
- **Interpretation:** rises with multi-buys, bundles, premiumization, and big Ramadan/Eid trips; falls with more frequent small trips (quick commerce).
- **Healthy range:** trend vs LY, same Hijri period; hypermarket baskets are several times supermarket baskets.
- **When bad:** cross-merchandising, complementary adjacencies, multi-buy mechanics, spend-and-save thresholds set ~15-20% above the current average basket.

## 9. Purchase frequency | تكرار الشراء

- **Formula:** `Trips (baskets) / Customers` in the period; for a category: `Category trips / Category buyers`.
- **Worked example:** 50,000 baskets / 12,000 customers = **4.2 trips per 13 weeks**; dairy: 28,000 trips / 7,000 buyers = 4.0.
- **Interpretation:** routine categories should show high frequency; low frequency in a routine category signals leakage to competitors.
- **Healthy range:** trend; compare segments (RFM) and stores.
- **When bad:** loyalty offers (personalized), availability of top items, price consistency on KVIs, app reminders.

## 10. In-stock % / on-shelf availability | نسبة التوافر

- **Definition:** % of SKU-store-days (or checks) where the item was available for sale.
- **Formula:** `SKU-store-days with stock > 0 / SKU-store-days ranged`. OSA (by shelf audit) is stricter: product on the shelf, not just in the back room.
- **Excel (weekly flags):** `=1-SUMIFS(Data[OOSStoreWeeks],Data[Category],A2,Data[WeekKey],TW)/SUMIFS(Data[StoreWeeks],Data[Category],A2,Data[WeekKey],TW)`
- **Worked example:** 9,700 of 10,000 SKU-store-days in stock → **97.0%**.
- **Interpretation:** each point of out-of-stock loses sales; shoppers substitute part, buy elsewhere part, or skip.
- **Healthy range:** ≥ 97% overall; ≥ 98-99% for A items and KVIs; 95% can be acceptable for C items.
- **When bad:** check forecast bias, safety stock, supplier fill rate, DC availability, shelf capacity vs days of supply, phantom inventory (system says stock, shelf is empty). See [`../10-inventory/`](../10-inventory/).

## 11. Days of cover | أيام التغطية

- **Definition:** how many days current stock will last at the expected sales rate.
- **Formula:** `On-hand units / Average daily units` (use forecast if available, else last 4 weeks). Value version: `Stock at cost / Daily COGS`.
- **Excel:** `=SUMIFS(Data[OnHandUnits],Data[SKU],A2,Data[WeekKey],TW)/(SUMIFS(Data[Units],Data[SKU],A2,Data[WeekKey],">="&W4start,Data[WeekKey],"<="&TW)/28)`
- **Worked example:** 6,000 units on hand; 250 units/day → **24 days**.
- **Interpretation:** too high = cash tied up, aging risk; too low = stock-out risk before the next delivery.
- **Healthy range (indicative):** fresh 2-5 days; ambient grocery 14-28; pharmacy 30-60; electronics 30-45; DIY 45-90; fashion is managed by season sell-through instead.
- **When bad:** high → stop orders, transfer between stores, promote, return to vendor; low → expedite, rebalance, check forecast.

## 12. Stock turn | دوران المخزون

- **Formula:** `Annual COGS / Average inventory at cost`. Days of inventory = `365 / Turn`.
- **Worked example:** COGS 3,600,000; average inventory 300,000 → **12 turns** → **30.4 days**.
- **Interpretation:** higher turn = less cash per SAR of sales. Pair with in-stock %: high turn with poor availability means under-stocking.
- **Healthy range (indicative):** grocery ambient 10-18; fresh 40+; pharmacy 4-8; electronics 6-10; fashion 3-6; DIY 3-6.
- **When bad:** same actions as days of cover; also SKU rationalization and supplier lead time reduction.

## 13. Sell-through % | نسبة البيع

- **Definition:** share of stock received (or available) that was sold in the period. Key in fashion, seasonal and new products.
- **Formulas:** `Units sold / Units received`; or `Units sold / (Units sold + Units on hand)`.
- **Worked example:** Eid kidswear: received 2,000, sold 1,400 in 4 weeks → **70%**.
- **Interpretation:** track weekly against a planned curve (e.g. 25% by week 2, 60% by week 6, 85% at season end).
- **Healthy range (indicative):** fashion full-price sell-through 55-70%, season-end 85-95%; seasonal grocery (Ramadan items) ≥ 90% by Eid.
- **When bad:** early markdown, move stock to strong stores, better visibility; next season buy shallower with re-order options.

## 14. Aged stock % | المخزون المتقادم

- **Definition:** value of stock older than a threshold (by receipt date or last sale), or within X days of expiry.
- **Formula:** `Stock value aged > 90 days / Total stock value`; for food/pharma: `Stock value with < 30% shelf life left / Total`.
- **Worked example:** 45,000 SAR aged > 90 days out of 600,000 → **7.5%**.
- **Interpretation:** future markdowns and write-offs; also blocks space and cash.
- **Healthy range:** < 5% (grocery/pharmacy); < 10% (DIY/electronics); expiry-risk stock < 1-2% of food stock.
- **When bad:** markdown ladder, return to vendor (agree in terms), donate near-expiry food where allowed, stop re-orders, FEFO (first-expiry-first-out) rotation. See [`../10-inventory/`](../10-inventory/).

## 15. Promo uplift % | الزيادة من العرض

- **Formula:** `Promo units / Baseline units − 1`; also report incremental units and net incremental after dip and cannibalization.
- **Worked example:** baseline 2,000, promo 5,200 → **+160%**; net incremental after 600 dip = 2,600 units.
- **Interpretation:** a response measure, not a profit measure.
- **Healthy range:** depends on depth and category; use your own history per mechanic (e.g. TPR 20% in juices typically gives a much higher uplift than in paracetamol).
- **When bad:** low uplift → wrong item (low elasticity), poor visibility (no display/flyer), stock-out; very high uplift with high dip → pantry loading.
- Detail: [`../09-promotions/03-baseline-and-uplift.md`](../09-promotions/03-baseline-and-uplift.md)

## 16. Promo ROI | عائد العرض

- **Formula:** `Net incremental GP / Retailer promo investment`.
- **Worked example:** NIGP 4,802 SAR; investment 1,643 → **2.9×**.
- **Healthy range:** ≥ 1.0× for repeatable promotions; strategic KVI promotions can be lower if traffic gain is proven.
- **When bad:** redesign mechanic, cut depth, more funding, targeted offers.
- Detail: [`../09-promotions/05-promo-roi.md`](../09-promotions/05-promo-roi.md)

## 17. Price index | مؤشر السعر

- **Formula:** `Our price / Competitor price × 100`; weighted: `Σ(our × units) / Σ(comp × units) × 100`.
- **Worked example:** 5-item KVI basket: weighted **101.5**, unweighted 101.3.
- **Healthy range:** Core KVIs 98-100; secondary 100-102; background 103-108; convenience 108-115 (set by your strategy).
- **When bad:** apply response rules, fund from low-elasticity background items.
- Detail: [`../08-pricing/05-competitor-price-monitoring.md`](../08-pricing/05-competitor-price-monitoring.md)

## 18. Fill rate | نسبة التوريد

- **Definitions:** unit fill rate = `Units delivered / Units ordered`; line fill rate = `PO lines delivered complete / PO lines`; order fill = `POs delivered complete / POs`.
- **Excel:** `=SUMIFS(PO[QtyDelivered],PO[Supplier],A2)/SUMIFS(PO[QtyOrdered],PO[Supplier],A2)`
- **Worked example:** ordered 10,000 units, delivered 9,400 → **94.0%** unit fill; 180 of 200 lines complete → **90.0%** line fill.
- **Interpretation:** short deliveries cascade into store out-of-stocks; line fill is usually lower than unit fill.
- **Healthy range:** unit fill ≥ 95-98%; for promo orders ≥ 98%.
- **When bad:** supplier scorecard and penalties in trade terms ([`../11-purchasing/`](../11-purchasing/)); raise safety stock temporarily; dual sourcing for PL.

## 19. On-time delivery / OTIF | التسليم في الموعد

- **Definitions:** on-time = `POs delivered on or before due date (or inside the delivery window) / POs`; OTIF = on time **and** in full.
- **Worked example:** 470 of 500 POs on time → **94.0%**; 440 of 500 on time and in full → **88.0%** OTIF.
- **Healthy range:** OTIF ≥ 90-95% (top suppliers ≥ 97%).
- **When bad:** root causes (supplier capacity, transport, DC slot booking, order lead time), delivery windows, penalties/incentives in terms.

---

## 20-26. Supporting KPIs

| # | KPI | Formula | Example | Healthy range (indicative) | Action when bad |
|---|---|---|---|---|---|
| 20 | Shrink % | `Inventory loss (known + unknown) at cost / Sales` | 40,000 / 5,000,000 = 0.8% | 0.5-1.5% grocery; higher in fresh, beauty, small electronics | Security tagging, cycle counts, receiving checks |
| 21 | Waste / expiry % | `Value written off for damage/expiry / Sales` | Fresh bakery 12,000 / 300,000 = 4.0% | Fresh 2-6%; ambient < 0.5% | Order smaller/more often, FEFO, markdown timing |
| 22 | Markdown % | `Markdown value / Sales at full price` | Fashion 180,000 / 1,200,000 = 15% | Fashion 10-25%; seasonal grocery < 10% | Buy depth, earlier smaller markdowns |
| 23 | Forecast accuracy (WAPE) | `Σ|actual − forecast| / Σ actual` | 8.1% (see `code/python/forecasting_basics.py`) | SKU-store-week 25-50% WAPE is common; category-week < 10% | Better baseline, promo/season inputs |
| 24 | Rate of sale (ROS) | `Units / (Stores ranged × Weeks)` | 13,000 / (100 × 13) = 10 | vs sub-category median | Range decisions |
| 25 | Average selling price (ASP) | `Sales / Units` | 500,000 / 40,000 = 12.50 | Trend vs inflation and mix | Explain via PVM bridge |
| 26 | Supplier income % | `Rebates + promo funding + fees / Purchases` | 450,000 / 9,000,000 = 5% | Depends on terms; track vs plan | Negotiation toolkit |

---

## Excel: one-row KPI calculator (copy into any sheet)

| Cell | Input / KPI | Formula |
|---|---|---|
| B2 | Sales TY | input |
| B3 | Sales LY | input |
| B4 | COGS TY | input |
| B5 | Avg inventory at cost | input |
| B6 | Space sqm | input |
| B7 | Buyers | input |
| B8 | Total customers | input |
| B9 | Baskets with category | input |
| B10 | On-hand units | input |
| B11 | Avg daily units | input |
| B13 | Growth % | `=B2/B3-1` |
| B14 | GM % | `=(B2-B4)/B2` |
| B15 | GMROI | `=(B2-B4)/B5` |
| B16 | Stock turn | `=B4/B5` |
| B17 | GP per sqm | `=(B2-B4)/B6` |
| B18 | Sales per sqm | `=B2/B6` |
| B19 | Penetration | `=B7/B8` |
| B20 | Frequency | `=B9/B7` |
| B21 | Spend per trip | `=B2/B9` |
| B22 | Days of cover | `=B10/B11` |

## Python: KPI dictionary

```python
def kpis(sales_ty, sales_ly, cogs, avg_inv_cost, sqm, buyers, customers, trips, on_hand, daily_units):
    gp = sales_ty - cogs
    return {
        "growth_%": round((sales_ty / sales_ly - 1) * 100, 1),
        "gm_%": round(gp / sales_ty * 100, 1),
        "gmroi": round(gp / avg_inv_cost, 2),
        "stock_turn": round(cogs / avg_inv_cost, 1),
        "gp_per_sqm": round(gp / sqm),
        "sales_per_sqm": round(sales_ty / sqm),
        "penetration_%": round(buyers / customers * 100, 1),
        "frequency": round(trips / buyers, 2),
        "spend_per_trip": round(sales_ty / trips, 2),
        "days_cover": round(on_hand / daily_units, 1),
    }

print(kpis(4_800_000, 4_400_000, 3_600_000, 300_000, 400, 3_600, 12_000, 14_400, 6_000, 250))
# growth 9.1%, gm 25.0%, gmroi 4.0, turn 12.0, gp/sqm 3000, sales/sqm 12000, pen 30.0%, freq 4.0, ...
```

Full scorecard over the synthetic dataset: [`code/python/kpi_scorecard.py`](code/python/kpi_scorecard.py) and [`code/sql/kpi_queries.sql`](code/sql/kpi_queries.sql).
