"""
Pareto / ABC by sales AND gross profit, slow movers and dead stock.

Usage:
    python abc_slow_movers.py --data ../../data --weeks 52 --out abc_result.csv
Works on the synthetic schema (sales_weekly.csv, products.csv).
"""
import argparse
import os

import numpy as np
import pandas as pd


def abc_class(values, a=0.80, b=0.95):
    """A/B/C per row. An item takes the class of the band in which it STARTS
    (cumulative share before it), so the item crossing 80% stays A."""
    s = values.sort_values(ascending=False)
    start = (s.cumsum() - s) / s.sum()
    cls = np.where(start < a, "A", np.where(start < b, "B", "C"))
    return pd.Series(cls, index=s.index).reindex(values.index)


def sku_table(sales, products, weeks=52):
    s = sales.copy()
    s["week_idx"] = (s.year - s.year.min()) * 52 + s.week
    last = s.week_idx.max()
    s = s[s.week_idx > last - weeks].merge(products[["sku", "category", "sub_category", "unit_cost"]], on="sku")
    s["gp"] = s.sales_net - s.cost
    t = s.groupby(["sku", "category", "sub_category"]).agg(
        sales=("sales_net", "sum"), gp=("gp", "sum"), units=("units", "sum"),
        store_weeks=("store_id", "size")).reset_index()
    # stock and last sale
    cur = s[s.week_idx == last].groupby("sku").agg(on_hand=("on_hand_units", "sum"))
    last_sale = s[s.units > 0].groupby("sku").week_idx.max()
    t = t.merge(cur, on="sku", how="left").merge(products[["sku", "unit_cost"]], on="sku")
    t["stock_value"] = t.on_hand.fillna(0) * t.unit_cost
    t["weeks_since_sale"] = last - t.sku.map(last_sale).fillna(last - weeks)
    l4 = s[s.week_idx > last - 4].groupby("sku").units.sum() / 28
    t["days_cover"] = t.on_hand / t.sku.map(l4).replace(0, np.nan)
    t["ros"] = t.units / t.store_weeks
    t["gm_pct"] = t.gp / t.sales
    return t


def classify(t, slow_ros_pct=0.10, dead_weeks=13, max_cover=90):
    t = t.copy()
    t["abc_sales"] = t.groupby("category", group_keys=False).sales.apply(abc_class)
    t["abc_gp"] = t.groupby("category", group_keys=False).gp.apply(lambda x: abc_class(x.clip(lower=0)))
    t["abc"] = t.abc_sales + t.abc_gp
    ros_cut = t.groupby("category").ros.transform(lambda x: x.quantile(slow_ros_pct))
    t["status"] = "OK"
    t.loc[(t.ros <= ros_cut) | (t.days_cover > max_cover), "status"] = "SLOW MOVER"
    t.loc[(t.weeks_since_sale >= dead_weeks) & (t.on_hand > 0), "status"] = "DEAD STOCK"
    t["action"] = t.status.map({
        "OK": "-",
        "SLOW MOVER": "Cut facings / stop re-order / transfer to best stores / review in range review",
        "DEAD STOCK": "Return to vendor if agreed, else markdown ladder (-30%, -50%), then write off",
    })
    return t


def pareto_summary(t):
    rows = []
    for cat, g in t.groupby("category"):
        g = g.sort_values("sales", ascending=False)
        cum = g.sales.cumsum() / g.sales.sum()
        rows.append(dict(category=cat, skus=len(g),
                         pct_skus_for_80pct_sales=round((cum <= 0.80).sum() / len(g) * 100, 1),
                         A_sales=int((g.abc_sales == "A").sum()), CC_items=int((g.abc == "CC").sum()),
                         slow=int((g.status == "SLOW MOVER").sum()), dead=int((g.status == "DEAD STOCK").sum()),
                         slow_dead_stock_value=round(g.loc[g.status != "OK", "stock_value"].sum())))
    return pd.DataFrame(rows)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", default="data")
    ap.add_argument("--weeks", type=int, default=52)
    ap.add_argument("--out", default=None)
    a = ap.parse_args()
    sales = pd.read_csv(os.path.join(a.data, "sales_weekly.csv"))
    products = pd.read_csv(os.path.join(a.data, "products.csv"))
    t = classify(sku_table(sales, products, a.weeks))
    print("Pareto summary (SYNTHETIC DATA)\n", pareto_summary(t).to_string(index=False))
    print("\nABC matrix (count of SKUs):\n", pd.crosstab(t.abc_sales, t.abc_gp))
    print("\nExceptions:\n", t[t.status != "OK"][["sku", "category", "abc", "ros", "days_cover",
                                                   "weeks_since_sale", "stock_value", "status"]]
          .round(1).to_string(index=False))
    if a.out:
        t.to_csv(a.out, index=False)


if __name__ == "__main__":
    main()
