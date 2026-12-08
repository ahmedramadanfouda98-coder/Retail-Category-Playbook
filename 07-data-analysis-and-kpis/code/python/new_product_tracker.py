"""
New product performance at 4 / 8 / 12 weeks with keep / fix / delist rules.

Usage:
    python new_product_tracker.py --data ../../data
A SKU is "new" if its launch_week (products.csv, index over the full
history, 1..104) is > 1. Forecast ROS defaults to the sub-category median
ROS unless a forecast column is supplied.
"""
import argparse
import os

import numpy as np
import pandas as pd

CHECKPOINTS = {4: 0.50, 8: 0.75, 12: 0.90}     # required ROS as share of target


def evaluate(sales, products, baskets=None, n_stores=None):
    s = sales.copy()
    s["week_idx"] = (s.year - s.year.min()) * 52 + s.week
    s = s.merge(products[["sku", "sub_category", "launch_week", "unit_cost"]], on="sku")
    n_stores = n_stores or s.store_id.nunique()
    last = s.week_idx.max()

    # benchmark: median ROS of established SKUs in the same sub-category, last 13 weeks
    est = s[(s.launch_week == 1) & (s.week_idx > last - 13)]
    bench = (est.groupby(["sub_category", "sku"]).units.sum()
             / est.groupby(["sub_category", "sku"]).store_id.size()).groupby("sub_category").median()

    out = []
    for sku, g in s[s.launch_week > 1].groupby("sku"):
        lw = int(g.launch_week.iloc[0])
        sub = g.sub_category.iloc[0]
        row = {"sku": sku, "sub_category": sub, "launch_week": lw, "weeks_live": int(last - lw + 1),
               "target_ros": round(float(bench.get(sub, np.nan)), 2)}
        for cp, req in CHECKPOINTS.items():
            win = g[(g.week_idx >= lw) & (g.week_idx < lw + cp)]
            if last - lw + 1 < cp:
                row[f"ros_w{cp}"] = np.nan
                continue
            selling_stores = win[win.units > 0].store_id.nunique()
            row[f"dist_w{cp}_%"] = round(selling_stores / n_stores * 100)
            ros = win.units.sum() / max(1, len(win))
            row[f"ros_w{cp}"] = round(ros, 2)
            row[f"ros_w{cp}_vs_target_%"] = round(ros / row["target_ros"] * 100) if row["target_ros"] else np.nan
            row[f"gm_w{cp}_%"] = round((win.sales_net.sum() - win.cost.sum()) / win.sales_net.sum() * 100, 1)
        out.append(row)
    res = pd.DataFrame(out)

    if baskets is not None:
        b = baskets.copy()
        buys = b.groupby(["sku", "customer_id"]).basket_id.nunique()
        rep = (buys >= 2).groupby("sku").mean()
        res["repeat_rate_%"] = (res.sku.map(rep) * 100).round(1)
    return res


def decide(r):
    """Keep / fix / delist at the latest checkpoint reached."""
    for cp in sorted(CHECKPOINTS, reverse=True):
        v = r.get(f"ros_w{cp}_vs_target_%")
        if pd.notna(v):
            req = CHECKPOINTS[cp] * 100
            dist = r.get(f"dist_w{cp}_%", 100)
            if dist < 90:
                return f"FIX (w{cp}): distribution {dist}% < 90% - check store ranging and DC stock"
            if v >= req:
                return f"KEEP (w{cp}): ROS {v}% of target >= {req:.0f}%"
            if v >= req * 0.7:
                return f"FIX (w{cp}): ROS {v}% of target; check price, facings, visibility, promo support"
            return f"DELIST REVIEW (w{cp}): ROS {v}% of target < {req * 0.7:.0f}%"
    return "TOO EARLY (< 4 weeks)"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", default="data")
    a = ap.parse_args()
    sales = pd.read_csv(os.path.join(a.data, "sales_weekly.csv"))
    products = pd.read_csv(os.path.join(a.data, "products.csv"))
    baskets = pd.read_csv(os.path.join(a.data, "baskets.csv"))
    res = evaluate(sales, products, baskets)
    res["decision"] = res.apply(decide, axis=1)
    pd.set_option("display.width", 220)
    print("New product tracker (SYNTHETIC DATA)\n", res.to_string(index=False))


if __name__ == "__main__":
    main()
