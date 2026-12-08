"""
Weekly category KPI scorecard: this week vs last week, last year and plan.

Works on the synthetic schema from generate_synthetic_data.py (or your own
data renamed to the same columns). All numbers produced from the synthetic
data are invented.

Usage:
    python kpi_scorecard.py --data ../../data --year 2026 --week 20
"""
import argparse
import os

import numpy as np
import pandas as pd


def load(data):
    r = lambda f: pd.read_csv(os.path.join(data, f))
    return {k: r(f"{k}.csv") for k in
            ["products", "stores", "space", "sales_weekly", "plan_weekly", "po_lines", "comp_prices", "baskets"]}


def add_week_idx(df):
    df = df.copy()
    df["week_idx"] = (df.year - df.year.min()) * 52 + df.week
    return df


def pct(a, b):
    return np.where(b != 0, a / b - 1, np.nan)


def category_week(sales, products):
    s = sales.merge(products[["sku", "category", "unit_cost"]], on="sku")
    s["gp"] = s.sales_net - s.cost
    s["inv_cost"] = s.on_hand_units * s.unit_cost
    s["promo_sales"] = s.sales_net * s.promo_flag
    g = s.groupby(["category", "year", "week", "week_idx"]).agg(
        sales=("sales_net", "sum"), gp=("gp", "sum"), units=("units", "sum"),
        promo_sales=("promo_sales", "sum"), inv_cost=("inv_cost", "sum"),
        oos=("oos_flag", "mean"), cogs=("cost", "sum")).reset_index()
    return g


def scorecard(d, year, week):
    sales = add_week_idx(d["sales_weekly"])
    products, plan = d["products"], d["plan_weekly"]
    cw = category_week(sales, products)
    tw_idx = (year - sales.year.min()) * 52 + week
    pick = lambda idx: cw[cw.week_idx == idx].set_index("category")
    tw, lw, ly = pick(tw_idx), pick(tw_idx - 1), pick(tw_idx - 52)
    pl = plan[(plan.year == year) & (plan.week == week)].set_index("category")

    # rolling 52 weeks for GMROI and stock turn
    r52 = cw[(cw.week_idx > tw_idx - 52) & (cw.week_idx <= tw_idx)].groupby("category").agg(
        gp52=("gp", "sum"), cogs52=("cogs", "sum"), inv_avg=("inv_cost", "mean"))
    # last 4 weeks average daily units for days of cover
    l4 = cw[(cw.week_idx > tw_idx - 4) & (cw.week_idx <= tw_idx)].groupby("category").units.mean() / 7
    s_tw = sales[sales.week_idx == tw_idx].merge(products[["sku", "category", "unit_cost"]], on="sku")
    on_hand_units = s_tw.groupby("category").on_hand_units.sum()

    space = d["space"].groupby("category").space_sqm.sum()

    # price index vs competitor (latest check on/before this week, sales weighted)
    cp = d["comp_prices"]
    cp = cp[cp.week_idx <= tw_idx]
    cp = cp[cp.week_idx == cp.week_idx.max()].merge(products[["sku", "category", "regular_price"]], on="sku")
    w_units = sales[sales.week_idx == tw_idx].groupby("sku").units.sum()
    cp["u"] = cp.sku.map(w_units).fillna(0)
    pidx = cp.groupby("category").apply(
        lambda x: (x.regular_price * x.u).sum() / (x.comp_price * x.u).sum() * 100, include_groups=False)

    # supplier service over the last 13 weeks
    po = d["po_lines"].merge(products[["sku", "category"]], on="sku")
    po["due_date"] = pd.to_datetime(po.due_date)
    end = pd.Timestamp(sales.loc[sales.week_idx == tw_idx, "week_start"].iloc[0]) + pd.Timedelta(days=6)
    po = po[(po.due_date > end - pd.Timedelta(weeks=13)) & (po.due_date <= end)]
    po["on_time"] = pd.to_datetime(po.delivered_date) <= po.due_date
    fill = po.groupby("category").apply(lambda x: x.qty_delivered.sum() / x.qty_ordered.sum(), include_groups=False)
    otd = po.groupby("category").on_time.mean()

    # loyalty metrics over the last 13 weeks
    b = d["baskets"].merge(products[["sku", "category"]], on="sku")
    b["date"] = pd.to_datetime(b.date)
    b = b[(b.date > end - pd.Timedelta(weeks=13)) & (b.date <= end)]
    n_cust = b.customer_id.nunique()
    n_bask = b.basket_id.nunique()
    loy = b.groupby("category").agg(buyers=("customer_id", "nunique"), trips=("basket_id", "nunique"),
                                    spend=("sales_incl_vat", "sum"))
    loy["penetration"] = loy.buyers / n_cust
    loy["frequency"] = loy.trips / loy.buyers
    loy["spend_per_trip"] = loy.spend / loy.trips
    loy["basket_penetration"] = loy.trips / n_bask

    out = pd.DataFrame(index=tw.index)
    out["sales_tw"] = tw.sales
    out["vs_lw_%"] = pct(tw.sales, lw.sales.reindex(tw.index)) * 100
    out["vs_ly_%"] = pct(tw.sales, ly.sales.reindex(tw.index)) * 100
    out["vs_plan_%"] = pct(tw.sales, pl.plan_sales_net.reindex(tw.index)) * 100
    out["gm_%"] = tw.gp / tw.sales * 100
    out["gm_pts_vs_ly"] = out["gm_%"] - (ly.gp / ly.sales * 100).reindex(tw.index)
    out["share_of_total_%"] = tw.sales / tw.sales.sum() * 100
    out["promo_share_%"] = tw.promo_sales / tw.sales * 100
    out["in_stock_%"] = (1 - tw.oos) * 100
    out["days_cover"] = on_hand_units / l4
    out["stock_turn_52w"] = r52.cogs52 / r52.inv_avg
    out["gmroi_52w"] = r52.gp52 / r52.inv_avg
    out["sales_per_sqm_wk"] = tw.sales / space
    out["gp_per_sqm_wk"] = tw.gp / space
    out["price_index"] = pidx
    out["fill_rate_%"] = fill * 100
    out["on_time_%"] = otd * 100
    out["penetration_%"] = loy.penetration * 100
    out["frequency_13w"] = loy.frequency
    out["spend_per_trip"] = loy.spend_per_trip
    return out.round(1)


def flags(sc):
    """Traffic lights using simple, editable thresholds."""
    rules = {
        "vs_ly_%": lambda v: "red" if v < -5 else "amber" if v < 0 else "green",
        "vs_plan_%": lambda v: "red" if v < -5 else "amber" if v < 0 else "green",
        "in_stock_%": lambda v: "red" if v < 95 else "amber" if v < 97 else "green",
        "days_cover": lambda v: "red" if v > 35 or v < 5 else "amber" if v > 28 else "green",
        "price_index": lambda v: "red" if v > 103 else "amber" if v > 101 else "green",
        "fill_rate_%": lambda v: "red" if v < 92 else "amber" if v < 95 else "green",
    }
    f = pd.DataFrame(index=sc.index)
    for c, rule in rules.items():
        f[c] = sc[c].apply(lambda v: rule(v) if pd.notna(v) else "n/a")
    return f


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", default="data")
    ap.add_argument("--year", type=int, default=2026)
    ap.add_argument("--week", type=int, default=20)
    a = ap.parse_args()
    d = load(a.data)
    sc = scorecard(d, a.year, a.week)
    pd.set_option("display.width", 200)
    print(f"Category scorecard - {a.year} week {a.week} (SYNTHETIC DATA)\n")
    print(sc.T.to_string())
    print("\nFlags:\n", flags(sc).T.to_string())


if __name__ == "__main__":
    main()
