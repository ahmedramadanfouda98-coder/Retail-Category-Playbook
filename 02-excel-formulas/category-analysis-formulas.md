# Category Analysis Formulas | معادلات تحليل الفئة

Sample table layout | شكل الجدول: `A=SKU, B=Category, C=Units, D=Sales, E=Cost, F=Period`

---

## 1. Category share | حصة الفئة

```
=SUMIF($B:$B, "Hair Care", $D:$D) / SUM($D:$D)
```

**EN:** Share of one category inside total sales. Run it per category to see the mix.
**AR:** نسبة فئة واحدة من إجمالي المبيعات. طبّقها على كل فئة عشان تشوف التوزيع.

## 2. Growth vs. last period | النمو مقارنة بالفترة السابقة

```
=(SUMIFS($D:$D,$B:$B,"Hair Care",$F:$F,"2026-Q3")
 -SUMIFS($D:$D,$B:$B,"Hair Care",$F:$F,"2026-Q2"))
 /SUMIFS($D:$D,$B:$B,"Hair Care",$F:$F,"2026-Q2")
```

**EN:** Quarter-on-quarter growth. Compare the category's growth to the total store growth: above it, the category is gaining share.
**AR:** النمو ربع السنوي. قارن نمو الفئة بنمو المتجر الكلي: لو أعلى، الفئة بتكسب حصة.

## 3. Margin % | نسبة الهامش

```
=(SUM($D:$D)-SUM($E:$E))/SUM($D:$D)
```

Per SKU: `=(D2-E2)/D2`

**EN:** Gross margin percentage. Watch it per SKU, not only per category; a healthy average can hide losers.
**AR:** نسبة إجمالي الربح. راقبها على مستوى الـ SKU مش الفئة بس؛ المتوسط الكويس ممكن يخبي منتجات خسرانة.

## 4. GMROI | العائد على الاستثمار في المخزون

```
=(Annual Gross Margin $) / (Average Inventory Cost)
=(SUM(D:D)-SUM(E:E)) / AVERAGE(InventoryCostRange)
```

**EN:** How many margin dollars each inventory dollar earns per year. Below 1 means the stock loses money. Use it to compare categories that look equal on sales.
**AR:** كام جنيه ربح بيحققه كل جنيه مستثمر في المخزون سنوياً. أقل من 1 يعني المخزون بيخسر. استخدمه للمقارنة بين فئات متقاربة في المبيعات.

## 5. ABC analysis | تحليل ABC

```
=SUM($D$2:D2)/SUM($D:$D)   (after sorting Sales descending)
=IF(F2<=0.8,"A",IF(F2<=0.95,"B","C"))
```

**EN:** Sort SKUs by sales descending, compute the cumulative share, then tag: A = top 80%, B = next 15%, C = the tail. A-items get availability priority; question every C-item's space.
**AR:** رتّب الـ SKUs بالمبيعات تنازلياً، احسب الحصة التراكمية، وصنّف: A لأول 80%، B لـ 15% التالية، C للباقي. منتجات A أولويتها التوافر؛ وراجع مساحة أي منتج C.

## 6. Promo uplift | قياس تأثير العرض

```
=(Promo week units / Average baseline units) - 1
=C2/AVERAGE(C8:C11)-1
```

**EN:** Compare promo-week units to a baseline of 3-4 normal weeks. A +40% uplift with a 30% discount and thin margin can still be a loss; always pair uplift with margin.
**AR:** قارن وحدات أسبوع العرض بمتوسط 3-4 أسابيع عادية. رفع 40% مع خصم 30% وهامش ضعيف ممكن يبقى خسارة؛ دايماً اربط الرفع بالهامش.

## 7. Price index vs. competitor | مؤشر السعر

```
=Your price / Competitor price * 100
```

**EN:** 100 = at parity. Track it per SKU role: Destination items near 95-100, Convenience can live at 105+.
**AR:** 100 = نفس السعر. تابعه حسب دور الـ SKU: منتجات Destination حوالي 95-100، والـ Convenience ممكن يعيش فوق 105.
