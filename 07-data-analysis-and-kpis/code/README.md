# Code | الأكواد

> **ملخص بالعربي:** سكربتات Python واستعلامات SQL جاهزة للتشغيل. ابدأ بتوليد بيانات تجريبية (وهمية بالكامل) ثم شغّل أي تحليل. كل سكربت يعمل أيضًا على البيانات المفتوحة الحقيقية حيث ذُكر.

## Quick start

```bash
cd 07-data-analysis-and-kpis/code
pip install -r requirements.txt
python python/generate_synthetic_data.py --out ../data          # SYNTHETIC data, ~20 seconds
python python/kpi_scorecard.py --data ../data --year 2026 --week 20
python python/abc_slow_movers.py --data ../data
python python/new_product_tracker.py --data ../data
python python/basket_analysis.py --source synthetic --data ../data
python python/rfm_segmentation.py --source synthetic --data ../data
python python/forecasting_basics.py --source synthetic --data ../data --category Beverages
python python/store_clustering.py --source synthetic --data ../data --k 3
python python/build_scorecard_xlsx.py --data ../data --out ../templates/category-scorecard.xlsx
```

`../data/` is git-ignored: generated files stay on your machine.

## Scripts

| Script | What it does | Real open data mode |
|---|---|---|
| `generate_synthetic_data.py` | 10 stores, 3 categories, ~50 SKUs, 104 weeks, Ramadan peaks, promos, PL, new SKUs, a dead-stock SKU, PO lines, competitor prices, 25k loyalty baskets | - |
| `kpi_scorecard.py` | Category KPIs TW vs LW/LY/plan + GMROI, turn, cover, price index, fill rate, OTD, penetration, frequency; traffic lights | - |
| `abc_slow_movers.py` | ABC by sales and GP, 3×3 matrix, slow movers, dead stock, value at risk | - |
| `new_product_tracker.py` | 4/8/12-week launch KPIs and keep/fix/delist | - |
| `basket_analysis.py` | Support, confidence, lift for pairs | `--source instacart` |
| `rfm_segmentation.py` | RFM scores and named segments | `--source uci` |
| `forecasting_basics.py` | Naive, seasonal naive, MA, SES, regression; WAPE/MAPE/bias | `--source rossmann` |
| `store_clustering.py` | k-means on standardized store features, elbow/silhouette, profiles | `--source rossmann` |
| `build_scorecard_xlsx.py` | Builds the Excel scorecard with live formulas | - |

## SQL

[`sql/kpi_queries.sql`](sql/kpi_queries.sql): 8 queries on the synthetic schema (weekly KPIs vs LW/LY/plan, ABC, slow/dead stock, penetration/frequency/basket, fill rate/OTIF, price index, GMROI/turn/GP per sqm, new-product repeat rate). Tested on SQLite; DuckDB notes inline.

To load the CSVs into SQLite:

```bash
python -c "import sqlite3,pandas as pd,glob,os; c=sqlite3.connect('retail.db'); [pd.read_csv(f).to_sql(os.path.basename(f)[:-4],c,index=False,if_exists='replace') for f in glob.glob('../data/*.csv')]"
sqlite3 retail.db < sql/kpi_queries.sql
```

All outputs from the synthetic data are invented and for practice only.
