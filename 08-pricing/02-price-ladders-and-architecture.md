# Price Ladders & Price Architecture | سلالم الأسعار وهيكلة الأسعار

> **ملخص بالعربي:** سلّم الأسعار هو ترتيب المنتجات داخل الفئة من الأرخص للأغلى (اقتصادي، متوسط، ممتاز) بفجوات سعرية واضحة تسمح للعميل أن "يطلع" درجة. القاعدة العملية: فجوة 20–40% بين كل درجة، وسعر الوحدة (لكل كجم أو لتر) يجب أن ينخفض كلما كبر الحجم. لو العبوة الكبيرة أغلى لكل لتر من الصغيرة فهذا "سلم مقلوب" يجب تصحيحه. يشمل الملف مثالًا رقميًا، معادلات Excel لفحص الفجوات، وكود Python.

---

## 1. Concept note

**Price architecture** = how price points are spread across a category so each shopper finds an entry point and a reason to trade up.

Three building blocks:

1. **Tiers (good / better / best).** Typically: entry (often private label), mainstream (national brands), premium (specialist or imported).
2. **Price points within a tier.** Few, clear points beat many close ones. 14.95, 15.25 and 15.50 on the same shelf confuse the shopper and look careless.
3. **Size-price curve.** Price per base unit (per kg, L, 100 ml, per wash, per tablet) should fall as pack size grows. Shoppers trust a store that rewards bigger packs.

### Rules of thumb (indicative, test on your data)

| Rule | Typical band | Why |
|---|---|---|
| Gap between tiers (same size) | 20-40% | Below ~15% the cheaper item looks suspicious or the dearer one looks unjustified. Above ~60% there is a hole where a competitor can sit |
| Gap between price points within a tier | ≥ 5-10% | Smaller gaps do not change choice; they only add complexity |
| Per-unit discount for larger pack | 10-25% per size step | Encourages trade up; inverted curves damage trust |
| Number of price points in a sub-category | 3-7 | More creates choice overload on the shelf |

---

## 2. Worked example (synthetic): shampoo 400 ml, KSA pharmacy chain

| Tier | Item | Shelf price (SAR) | Gap to tier below | Net price ex VAT | Cost | Margin % |
|---|---|---|---|---|---|---|
| Entry | PL shampoo 400 ml | 9.95 | - | 8.65 | 5.20 | 39.9% |
| Mainstream low | Brand A 400 ml | 16.95 | +70% | 14.74 | 10.60 | 28.1% |
| Mainstream | Brand B 400 ml | 18.95 | +12% | 16.48 | 11.90 | 27.8% |
| Premium | Brand C 400 ml | 32.95 | +74% | 28.65 | 18.50 | 35.4% |

**Diagnosis**

- Entry → Brand A gap is 70%: too wide. A shopper who wants "a bit better than PL" has nothing between 9.95 and 16.95. Option: add a PL+ (premium private label) at ~12.95 (+30%).
- Brand A → Brand B gap 12%: too close. They split the same shopper. Keep the stronger one at full range and reduce the other to its two best variants.
- Mainstream → premium 74%: acceptable for a premium tier only if Brand C carries a clear benefit (salon, dermatological). Otherwise add a 24.95 "masstige" point.

### Size-price curve check (same brand)

| Pack | Price (SAR) | Price per 100 ml | Change per size step |
|---|---|---|---|
| 200 ml | 11.50 | 5.75 | - |
| 400 ml | 18.95 | 4.74 | -17.6% ✅ |
| 700 ml | 34.95 | 4.99 | +5.4% ❌ inverted |

The 700 ml is dearer per 100 ml than the 400 ml. Shoppers who compare unit prices will buy two 400 ml packs, or leave. Fix: reprice 700 ml to ≤ 29.95 (4.28/100 ml, -9.7%) or ask the supplier for a cost that supports it.

### Ladders in other retail types (synthetic)

| Type | Entry | Mainstream | Premium | Note |
|---|---|---|---|---|
| Grocery: olive oil 1 L | 24.95 (PL Spanish) | 34.95 (brand) | 54.95 (extra virgin, PDO) | Ramadan: sharpen entry, keep premium for gifting |
| Electronics: 55" TV | 1,699 | 2,499 | 4,299 | Spec gap must be visible on the price tag (refresh rate, panel type) |
| Fashion: men's polo | 49 | 89 | 159 | Seasonal markdown plan pre-set per tier |
| DIY: cordless drill | 149 | 349 | 799 | Bundle battery and charger to make the step-up clear |
| Pharmacy: vitamin C 1000 mg 30s | 19.95 | 34.95 | 59.95 | Per-tablet price must fall with 60s and 90s packs |

---

## 3. Excel template: ladder checker

| | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| 1 | SKU | Tier rank | Pack size | Size unit base | Shelf price | Price per base | Gap to previous | Flag |
| 2 | PL 400 | 1 | 400 | 100 | 9.95 | `=E2/C2*D2` | | |
| 3 | Brand A 400 | 2 | 400 | 100 | 16.95 | `=E3/C3*D3` | `=F3/F2-1` | `=IF(G3<0.15,"TOO CLOSE",IF(G3>0.6,"HOLE","OK"))` |

Size-curve flag (rows sorted by brand, then pack size ascending):

```
=IF(AND(A3=A2, F3>=F2), "INVERTED", "OK")
```

Use column A = brand for this check. Count problems for the dashboard:

```
=COUNTIF(H:H,"INVERTED")+COUNTIF(H:H,"TOO CLOSE")+COUNTIF(H:H,"HOLE")
```

Conditional formatting: red fill when H ≠ "OK".

---

## 4. Python: ladder and size-curve audit

```python
import pandas as pd

def audit_ladder(df, min_gap=0.15, max_gap=0.60):
    """df columns: brand, tier_rank, pack_size, base (e.g. 100 for per-100ml), price."""
    d = df.copy()
    d["price_per_base"] = d["price"] / d["pack_size"] * d["base"]

    # Size curve: within a brand, per-base price must fall as pack grows
    d = d.sort_values(["brand", "pack_size"])
    d["size_step"] = d.groupby("brand")["price_per_base"].pct_change()
    d["size_flag"] = d["size_step"].apply(lambda x: "INVERTED" if x >= 0 else "OK")

    # Tier gaps: compare cheapest item of each tier at a reference size
    ref = d.groupby("tier_rank")["price_per_base"].min().sort_index()
    gaps = ref.pct_change().rename("tier_gap").to_frame()
    gaps["tier_flag"] = gaps["tier_gap"].apply(
        lambda g: "" if pd.isna(g) else "TOO CLOSE" if g < min_gap
        else "HOLE" if g > max_gap else "OK")
    return d, gaps

items = pd.DataFrame({
    "brand":     ["PL", "A", "B", "C", "B", "B"],
    "tier_rank": [1, 2, 2, 3, 2, 2],
    "pack_size": [400, 400, 400, 400, 200, 700],
    "base":      [100] * 6,
    "price":     [9.95, 16.95, 18.95, 32.95, 11.50, 34.95],
})
detail, tiers = audit_ladder(items)
print(detail[detail["size_flag"] == "INVERTED"][["brand", "pack_size", "price_per_base"]])
print(tiers)
```

### SQL: price per base unit by sub-category (generic schema)

```sql
-- products(sku, brand, sub_category, pack_size, pack_unit), prices(sku, price_date, shelf_price)
WITH cur AS (
  SELECT p.sku, p.brand, p.sub_category, p.pack_size, p.pack_unit, pr.shelf_price,
         pr.shelf_price / p.pack_size * CASE WHEN p.pack_unit IN ('ml','g') THEN 100 ELSE 1 END
             AS price_per_base
  FROM products p
  JOIN prices pr ON pr.sku = p.sku
  WHERE pr.price_date = (SELECT MAX(price_date) FROM prices)
)
SELECT c.*,
       LAG(price_per_base) OVER (PARTITION BY brand, sub_category ORDER BY pack_size) AS prev_ppb,
       CASE WHEN price_per_base >= LAG(price_per_base)
                 OVER (PARTITION BY brand, sub_category ORDER BY pack_size)
            THEN 'INVERTED' ELSE 'OK' END AS size_flag
FROM cur c
ORDER BY sub_category, brand, pack_size;
```

---

## 5. Open-data case study: Dunnhumby size-price curves

1. From `product.csv` take `COMMODITY_DESC = 'FLUID MILK PRODUCTS'` (or any category with sizes in `CURR_SIZE_OF_PRODUCT`).
2. Parse size: extract the number and unit from strings like `1 GA`, `64 OZ`, `.5 GAL`. Convert to one base (fl oz).
3. Compute average shelf price per product from the elasticity SQL in [`01-price-elasticity.md`](01-price-elasticity.md).
4. Price per fl oz by `BRAND` (National / Private) and size. Plot size (x) vs price per oz (y), one line per brand type.
5. Report: where is the curve inverted, and what is the average gap PL vs national at the same size?

---

## 6. Common mistakes

- Setting each SKU price alone, from cost + target margin. The ladder ends up random.
- Ignoring the per-unit price on multipacks and promotions. A "2 for 35" on 400 ml can make the 700 ml look like a bad deal.
- Copying a competitor's ladder without checking your own assortment depth.
- Too many price points in a small bay. Pharmacies with 1 m of shampoo do not need 12 price points.
- Premium tier with no visible benefit on pack or shelf. It will not sell; it only makes mainstream look cheap.

## 7. Claude-ready prompt

```
Role: category pricing manager.
Input: product list with [sku, brand, tier (entry/main/premium), pack_size,
pack_unit, shelf_price incl. 15% VAT, unit_cost ex VAT, last 13w units].
Tasks:
1. Compute price per base unit (per 100 ml / 100 g / unit).
2. Flag inverted size curves within each brand.
3. Compute tier gaps at the most common pack size; flag < 15% or > 60%.
4. Count price points per sub-category; flag > 7.
5. For each flag propose a fix (new price, delist, add PL+ tier) and its
   margin effect using last 13w units (assume units unchanged).
Output: issues table, then a proposed ladder table, then 3 bullets on
risks. No invented numbers.
```

## 8. Practice questions

1. 1 kg sugar 6.50 SAR, 2 kg 13.50 SAR. Problem? → Per kg 6.50 vs 6.75: inverted. Price 2 kg at ≤ 11.95 (5.98/kg, -8%).
2. Entry tier 12 SAR, mainstream 13 SAR. What happens? → 8% gap, too close; shoppers see no reason for the entry item or doubt its quality. Widen to ~15-16 SAR or drop one.
3. Electronics: three 55" TVs at 2,299, 2,349 and 2,399. Advice? → 2% steps add nothing. Keep two with a clear spec gap and ~20% price gap.
