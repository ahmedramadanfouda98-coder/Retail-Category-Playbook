# Pricing Toolkit | أدوات التسعير

> **ملخص بالعربي:** خمس أدوات HTML ثابتة (Static) لدرس [سلالم الأسعار](../02-price-ladders-and-architecture.md). كل الحساب جوه المتصفح. مفيش سيرفر، ولا Analytics، ولا سكريبتات من CDN، ولا رفع ملفات. كل أداة فيها مثال افتراضي بالريال تقدر تعدّله، وزرار يرجّع المثال.

| # | Tool | Folder | What it does |
|---|---|---|---|
| 1 | Price Ladder Auditor | [`price-ladder/`](price-ladder/index.html) (`#auditor`) | CSV/XLSX in. Tier gap at a chosen reference size, price-point steps inside each tier, shelf steps (info), tier overlaps, and size curves per `product_family_id`. Regular and promo counted separately. |
| 2 | Ladder Visualizer | same page (`#visualizer`) | Same data and filters. Shelf prices as points on one price scale, colour + shape + label per tier, click/keyboard details with close points, table view (default on phones). |
| 3 | Gap Filler | [`gap-filler/`](gap-filler/index.html) | Middle prices whose gap to the lower AND upper price fit a band (default 20–40%). `.95` candidates are re-checked after rounding. Says whether the band has no price at all, or prices but no `.95`. |
| 4 | Promo Ladder Checker | [`promo-ladder/`](promo-ladder/index.html) | Sizes of one product before/during a promo. Unit prices, inversions, and for any size pair: small-pack floor and large-pack ceiling (equality point + nearest cent). Full curve re-checked on every change. |
| 5 | Value-per-Active Comparator | [`value-per-active/`](value-per-active/index.html) | SAR per 100 mg of the same named active (or a defined combination such as total EPA+DHA). Per-unit vs per-serving labels and mg/g/mcg normalised. Different actives are never ranked together. |

Templates: [`samples/price-ladder-template.csv`](samples/price-ladder-template.csv), [`samples/price-ladder-template.xlsx`](samples/price-ladder-template.xlsx).

## Definitions used (from the price ladders lesson)

- **Tier gap** = lowest price in a tier ÷ lowest price in the tier directly below − 1, at the **same pack size**. If a tier in between is missing at that size, the gap is reported as *not measured*; it is never bridged.
- **Price point step** = a price ÷ the next lower price **inside the same tier** − 1.
- **Shelf step** = a price ÷ the next lower price on the shelf, any tier − 1. Shown for information; not the same as a tier gap (shampoo sample: tier gap 94.4% vs shelf step 73.9%).
- **Size curve** = unit price across sizes of the **same product/formulation** (`product_family_id`), not across a brand. Larger pack with a higher unit price = *inverted*; equal unit price = *equal* (its own flag).
- Starting thresholds (editable, heuristics, not proof): tier gap below 15% or above 60%; step inside a tier below 5%.

All maths uses unrounded inputs. Rounding is for display only, except for prices a person could actually put on a tag (`.95` candidates, the nearest cent around a breakpoint).

## Data and privacy

- Files are read with the browser's `File` API and never leave the page. Each page sets a Content-Security-Policy with `connect-src 'none'`, `form-action 'none'` and `script-src 'self'`, so the page cannot send data anywhere even by mistake.
- **XLSX** is read by a small reader written for this toolkit ([`shared/io.js`](shared/io.js)) using the browser's built-in `DecompressionStream`. **No third-party library is bundled**, so there is no extra licence notice to carry. It reads the first sheet as text, never evaluates formulas (it uses the value Excel saved and tells you how many formula cells it saw), refuses `.xlsm`/`.xls`, never reads macros, and caps file size (5 MB), unzipped size, rows (5000), columns (30) and cell length.
- Every imported value is shown with `textContent`, never as HTML.
- All examples are hypothetical. No real company or customer data.

## Preview locally

The pages load `../shared/*.js`, so open them through a local web server (opening the file directly may be blocked by the browser's file rules):

```bash
python3 -m http.server 8000
```

Run that from the repository root, then open `http://localhost:8000/08-pricing/tools/`.

## Tests

Unit tests (Node 18+, no dependencies):

```bash
node --test '08-pricing/tools/tests/*.test.js'
```

Browser check at 390 px (needs Playwright with Chromium; optional screenshot folder):

```bash
node 08-pricing/tools/tests/e2e.js
```

Rebuild the XLSX template and fixtures after changing the CSV template (Python standard library only):

```bash
python3 -I 08-pricing/tools/tests/make_xlsx_fixtures.py
```
