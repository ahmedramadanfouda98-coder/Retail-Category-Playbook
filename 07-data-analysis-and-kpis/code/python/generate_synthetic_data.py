"""
Generate a SYNTHETIC retail dataset for practising the analyses in this playbook.

Everything produced here is invented. It is not real company data.
It mimics a small GCC grocery/pharmacy chain: 10 stores, 3 categories,
~60 SKUs, 104 weeks, with Ramadan-like peaks, promotions, private label,
supplier deliveries, competitor prices and loyalty baskets.

Usage:
    python generate_synthetic_data.py --out ../../data --seed 42

Outputs (CSV):
    products.csv, stores.csv, space.csv, sales_weekly.csv, plan_weekly.csv,
    po_lines.csv, comp_prices.csv, baskets.csv
"""
import argparse
import os

import numpy as np
import pandas as pd

VAT = 0.15
WEEKS = 104
START = pd.Timestamp("2025-01-02")          # a Thursday, week 1
# Ramadan-like peak weeks (moves ~11 days earlier each year)
RAMADAN_WEEKS = {2025: range(9, 14), 2026: range(7, 12)}

CATEGORIES = {
    "Dairy":      {"subs": ["Milk", "Laban", "Yogurt", "Cheese"], "ramadan": 1.35, "base": 260},
    "Beverages":  {"subs": ["Juice", "Water", "Soft drinks"],      "ramadan": 1.60, "base": 220},
    "Baby care":  {"subs": ["Diapers", "Wipes", "Toiletries"],     "ramadan": 1.05, "base": 90},
}


def make_products(rng):
    rows, i = [], 1
    for cat, cfg in CATEGORIES.items():
        for sub in cfg["subs"]:
            n = rng.integers(4, 7)
            for k in range(n):
                brand_type = "PL" if k == 0 else "NB"
                price = round(float(np.round(rng.uniform(4, 60) * (0.75 if brand_type == "PL" else 1), 1)) - 0.05, 2)
                margin = rng.uniform(0.32, 0.42) if brand_type == "PL" else rng.uniform(0.22, 0.32)
                cost = round(price / (1 + VAT) * (1 - margin), 2)
                launch = int(rng.choice([1] * 8 + [70, 80, 90]))   # a few new SKUs in year 2
                rows.append(dict(sku=f"SKU{i:03d}", sku_name=f"{sub} item {k + 1}",
                                 category=cat, sub_category=sub,
                                 brand="Store brand" if brand_type == "PL" else f"Brand {chr(65 + k)}",
                                 brand_type=brand_type, regular_price=price, unit_cost=cost,
                                 launch_week=launch, supplier=f"Supplier {1 + (i % 6)}",
                                 popularity=float(rng.lognormal(0, 0.9))))
                i += 1
    return pd.DataFrame(rows)


def make_stores(rng, n=10):
    regions = ["Riyadh", "Jeddah", "Dammam", "Riyadh", "Jeddah", "Makkah", "Riyadh", "Khobar", "Madinah", "Riyadh"]
    rows = []
    for s in range(1, n + 1):
        fmt = "Hyper" if s <= 3 else "Super"
        rows.append(dict(store_id=f"S{s:02d}", region=regions[s - 1], format=fmt,
                         selling_area_sqm=int(rng.uniform(5000, 9000) if fmt == "Hyper" else rng.uniform(900, 2200)),
                         size_index=float(rng.uniform(2.0, 3.0) if fmt == "Hyper" else rng.uniform(0.6, 1.2))))
    return pd.DataFrame(rows)


def make_space(stores, rng):
    rows = []
    for _, s in stores.iterrows():
        for cat in CATEGORIES:
            sqm = round(s.selling_area_sqm * {"Dairy": 0.035, "Beverages": 0.04, "Baby care": 0.02}[cat]
                        * rng.uniform(0.85, 1.15), 1)
            rows.append(dict(store_id=s.store_id, category=cat, space_sqm=sqm, linear_m=round(sqm * 1.6, 1)))
    return pd.DataFrame(rows)


def make_sales(products, stores, rng):
    weeks = pd.DataFrame({"week_idx": np.arange(1, WEEKS + 1)})
    weeks["week_start"] = START + pd.to_timedelta((weeks.week_idx - 1) * 7, unit="D")
    weeks["year"] = np.where(weeks.week_idx <= 52, 2025, 2026)
    weeks["week"] = np.where(weeks.week_idx <= 52, weeks.week_idx, weeks.week_idx - 52)
    out = []
    for _, p in products.iterrows():
        cfg = CATEGORIES[p.category]
        promo_weeks = set(rng.choice(np.arange(p.launch_week, WEEKS + 1),
                                     size=max(1, int((WEEKS - p.launch_week) * 0.12)), replace=False))
        for _, s in stores.iterrows():
            base = cfg["base"] * p.popularity * s.size_index / 6
            stock = base * 3
            for _, w in weeks.iterrows():
                if w.week_idx < p.launch_week:
                    continue
                season = cfg["ramadan"] if w.week in RAMADAN_WEEKS[w.year] else 1.0
                trend = 1 + 0.03 * (w.week_idx / 52)
                promo = int(w.week_idx in promo_weeks)
                ramp = min(1.0, 0.4 + 0.1 * (w.week_idx - p.launch_week)) if p.launch_week > 1 else 1.0
                demand = base * season * trend * ramp * (1.7 if promo else 1.0) * rng.lognormal(0, 0.15)
                if p.name == 10 and w.week_idx > 86:      # one SKU stops selling: dead stock example
                    demand = 0.0
                stock_start = stock
                oos = rng.random() < 0.03
                units = int(min(demand * (0.4 if oos else 1.0), stock_start)) if stock_start > 0 else 0
                price = p.regular_price * (0.85 if promo else 1.0)
                refill = 0.0 if (p.name == 10 and w.week_idx > 86) else base * season * (1.7 if promo else 1.0) * rng.uniform(0.85, 1.15)
                stock = max(0.0, stock_start - units + refill)
                out.append((int(w.year), int(w.week), w.week_start.date(), s.store_id, p.sku, units,
                            round(units * price, 2), round(units * price / (1 + VAT), 2),
                            round(units * p.unit_cost, 2), promo, int(stock), int(oos)))
    cols = ["year", "week", "week_start", "store_id", "sku", "units", "sales_incl_vat", "sales_net",
            "cost", "promo_flag", "on_hand_units", "oos_flag"]
    return pd.DataFrame(out, columns=cols)


def make_plan(sales, products):
    s = sales.merge(products[["sku", "category"]], on="sku")
    ly = s[s.year == 2025].groupby(["week", "category"])[["sales_net", "cost"]].sum().reset_index()
    ly["year"] = 2026
    ly["plan_sales_net"] = (ly.sales_net * 1.05).round(0)
    ly["plan_gp"] = ((ly.sales_net - ly.cost) * 1.06).round(0)
    return ly[["year", "week", "category", "plan_sales_net", "plan_gp"]]


def make_po_lines(products, rng, n=1500):
    rows = []
    for i in range(n):
        p = products.sample(1, random_state=int(rng.integers(0, 1e9))).iloc[0]
        order = START + pd.Timedelta(days=int(rng.integers(0, 720)))
        due = order + pd.Timedelta(days=int(rng.choice([3, 5, 7])))
        late = int(rng.choice([0] * 17 + [1, 2, 3]))
        qty = int(rng.integers(20, 400))
        fill = 1.0 if rng.random() < 0.8 else rng.uniform(0.6, 0.99)
        rows.append(dict(po_id=f"PO{i:05d}", supplier=p.supplier, sku=p.sku, order_date=order.date(),
                         due_date=due.date(), delivered_date=(due + pd.Timedelta(days=late)).date(),
                         qty_ordered=qty, qty_delivered=int(qty * fill)))
    return pd.DataFrame(rows)


def make_comp_prices(products, rng):
    rows = []
    for w in range(1, WEEKS + 1, 2):
        for _, p in products.iterrows():
            rows.append(dict(week_idx=w, sku=p.sku, competitor="Competitor X",
                             comp_price=round(p.regular_price * rng.uniform(0.92, 1.08), 2)))
    return pd.DataFrame(rows)


def make_baskets(products, stores, rng, n_customers=3000, n_baskets=25000):
    pop = products.popularity / products.popularity.sum()
    cust_freq = rng.gamma(1.5, 1.0, n_customers)
    cust_p = cust_freq / cust_freq.sum()
    rows = []
    for b in range(1, n_baskets + 1):
        c = int(rng.choice(n_customers, p=cust_p)) + 1
        day = START + pd.Timedelta(days=int(rng.integers(0, WEEKS * 7)))
        store = stores.store_id.iloc[c % len(stores)]
        k = int(rng.integers(1, 7))
        items = rng.choice(products.index, size=k, replace=False, p=pop)
        # built-in affinity: diapers -> wipes, milk -> laban
        subs = set(products.loc[items, "sub_category"])
        extra = []
        if "Diapers" in subs and rng.random() < 0.5:
            extra.append(products[products.sub_category == "Wipes"].index[0])
        if "Milk" in subs and rng.random() < 0.35:
            extra.append(products[products.sub_category == "Laban"].index[0])
        for idx in set(list(items) + extra):
            p = products.loc[idx]
            q = int(rng.integers(1, 3))
            rows.append((f"B{b:06d}", f"C{c:05d}", store, day.date(), p.sku, q, round(q * p.regular_price, 2)))
    return pd.DataFrame(rows, columns=["basket_id", "customer_id", "store_id", "date", "sku", "units", "sales_incl_vat"])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="data")
    ap.add_argument("--seed", type=int, default=42)
    a = ap.parse_args()
    rng = np.random.default_rng(a.seed)
    os.makedirs(a.out, exist_ok=True)
    products = make_products(rng)
    stores = make_stores(rng)
    sales = make_sales(products, stores, rng)
    files = {
        "products.csv": products.drop(columns="popularity"),
        "stores.csv": stores.drop(columns="size_index"),
        "space.csv": make_space(stores, rng),
        "sales_weekly.csv": sales,
        "plan_weekly.csv": make_plan(sales, products),
        "po_lines.csv": make_po_lines(products, rng),
        "comp_prices.csv": make_comp_prices(products, rng),
        "baskets.csv": make_baskets(products, stores, rng),
    }
    for name, df in files.items():
        df.to_csv(os.path.join(a.out, name), index=False)
        print(f"{name:20s} {len(df):>8,d} rows")
    print("SYNTHETIC data written to", os.path.abspath(a.out))


if __name__ == "__main__":
    main()
