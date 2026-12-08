"""Marketing and trade marketing toolkit.

- loyalty_kpis: buyers, penetration, frequency, spend per trip, spend per buyer, by period
- decompose_sales: sales = buyers x frequency x spend per trip (log contributions)
- retention: retained, new, lapsed customers between two periods
- switching_matrix: customers' main brand in period A vs period B (within a category)
- share_of_wallet_proxy: category spend share of each customer's total basket spend
- iroas: incremental ROAS from a test vs holdout campaign, with a two-sample z test
- customer_features / segment_customers: behaviour-based customer segments (k-means)
- jbp_bridge: growth gap from current run-rate to target split into levers

Run on the playbook's SYNTHETIC baskets:
    python marketing_tools.py --data ../../07-data-analysis-and-kpis/data --category Dairy
"""
from __future__ import annotations
import argparse
import math
import numpy as np
import pandas as pd
from statistics import NormalDist


def load(data_dir):
    b = pd.read_csv(f"{data_dir}/baskets.csv", parse_dates=["date"])
    p = pd.read_csv(f"{data_dir}/products.csv")
    b = b.merge(p[["sku", "category", "brand", "brand_type"]], on="sku")
    b["sales_net"] = b["sales_incl_vat"] / 1.15
    b["year"] = b["date"].dt.year
    return b


def loyalty_kpis(b: pd.DataFrame, period="year", category=None) -> pd.DataFrame:
    """Penetration = category buyers / all active loyalty customers in the period."""
    active = b.groupby(period)["customer_id"].nunique().rename("active_customers")
    x = b if category is None else b[b["category"] == category]
    g = x.groupby(period)
    out = pd.DataFrame({
        "buyers": g["customer_id"].nunique(),
        "trips": g["basket_id"].nunique(),
        "sales_net": g["sales_net"].sum(),
    }).join(active)
    out["penetration"] = out["buyers"] / out["active_customers"]
    out["frequency"] = out["trips"] / out["buyers"]
    out["spend_per_trip"] = out["sales_net"] / out["trips"]
    out["spend_per_buyer"] = out["sales_net"] / out["buyers"]
    return out


def decompose_sales(k: pd.DataFrame, a, b) -> pd.DataFrame:
    """Split the sales change from period a to b into buyers, frequency, spend per trip."""
    parts = {"buyers": "buyers", "frequency": "frequency", "spend_per_trip": "spend_per_trip"}
    total = k.loc[b, "sales_net"] - k.loc[a, "sales_net"]
    logs = {n: math.log(k.loc[b, c] / k.loc[a, c]) for n, c in parts.items()}
    s = sum(logs.values())
    rows = [(n, k.loc[a, parts[n]], k.loc[b, parts[n]], v / s * total if s else 0.0) for n, v in logs.items()]
    return pd.DataFrame(rows, columns=["driver", "from", "to", "contribution_sar"]).round(2)


def retention(b: pd.DataFrame, a, c, period="year", category=None) -> dict:
    x = b if category is None else b[b["category"] == category]
    A = set(x.loc[x[period] == a, "customer_id"])
    C = set(x.loc[x[period] == c, "customer_id"])
    return {"buyers_a": len(A), "buyers_b": len(C), "retained": len(A & C), "new": len(C - A),
            "lapsed": len(A - C), "retention_rate": len(A & C) / len(A) if A else float("nan")}


def switching_matrix(b: pd.DataFrame, category, a, c, period="year", level="brand") -> pd.DataFrame:
    """Main brand = brand with the highest spend per customer in the period."""
    x = b[b["category"] == category]

    def main(per):
        s = x[x[period] == per].groupby(["customer_id", level])["sales_net"].sum().reset_index()
        return s.sort_values("sales_net").groupby("customer_id").tail(1).set_index("customer_id")[level]

    m = pd.concat([main(a).rename("from"), main(c).rename("to")], axis=1)
    m["from"] = m["from"].fillna("(not buying)")
    m["to"] = m["to"].fillna("(lapsed)")
    return pd.crosstab(m["from"], m["to"], margins=True)


def share_of_wallet_proxy(b: pd.DataFrame, category, period_value, period="year") -> pd.Series:
    x = b[b[period] == period_value]
    tot = x.groupby("customer_id")["sales_net"].sum()
    cat = x[x["category"] == category].groupby("customer_id")["sales_net"].sum()
    return (cat / tot).fillna(0).describe()


def customer_features(b: pd.DataFrame, year: int) -> pd.DataFrame:
    x = b[b["year"] == year]
    g = x.groupby("customer_id")
    f = pd.DataFrame({
        "spend": g["sales_net"].sum(),
        "trips": g["basket_id"].nunique(),
        "pl_share": x[x.brand_type == "PL"].groupby("customer_id")["sales_net"].sum()
                    .reindex(g.size().index, fill_value=0) / g["sales_net"].sum(),
    })
    mix = x.pivot_table(index="customer_id", columns="category", values="sales_net",
                        aggfunc="sum", fill_value=0)
    mix = mix.div(mix.sum(axis=1), axis=0).add_prefix("share_")
    f = f.join(mix)
    f["spend_per_trip"] = f["spend"] / f["trips"]
    return f

def kmeans(X, k, n_init=10, iters=100, seed=0):
    rng = np.random.default_rng(seed)
    best = None
    for _ in range(n_init):
        c = X[rng.choice(len(X), k, replace=False)]
        for _ in range(iters):
            lab = ((X[:, None, :] - c[None]) ** 2).sum(-1).argmin(1)
            new = np.array([X[lab == j].mean(0) if (lab == j).any() else c[j] for j in range(k)])
            if np.allclose(new, c):
                break
            c = new
        inertia = ((X - c[lab]) ** 2).sum()
        if best is None or inertia < best[0]:
            best = (inertia, lab, c)
    return best


def segment_customers(b, year, k=4, seed=0):
    """Behaviour segments: log spend, trips, PL share, category mix; standardized k-means."""
    f = customer_features(b, year)
    cols = ["spend", "trips", "pl_share"] + [c for c in f.columns if c.startswith("share_")]
    X = f[cols].copy()
    X["spend"] = np.log1p(X["spend"])
    Z = ((X - X.mean()) / X.std()).to_numpy()
    inertia, lab, _ = kmeans(Z, k, seed=seed)
    f["segment"] = lab
    return f, inertia


def iroas(test_sales, holdout_sales, test_n, holdout_n, spend, margin=None,
          test_sd=None, holdout_sd=None):
    """Incremental return on ad spend from a randomized test/holdout.
    test_sales/holdout_sales: total sales per group during the campaign; n: customers per group."""
    t_avg, h_avg = test_sales / test_n, holdout_sales / holdout_n
    incr_per_cust = t_avg - h_avg
    incr_sales = incr_per_cust * test_n
    res = {"test_avg": t_avg, "holdout_avg": h_avg, "lift_pct": incr_per_cust / h_avg,
           "incremental_sales": incr_sales, "iroas": incr_sales / spend,
           "roas_naive": test_sales / spend}
    if margin is not None:
        res["incremental_gp"] = incr_sales * margin
        res["gp_roi"] = (incr_sales * margin - spend) / spend
    if test_sd is not None and holdout_sd is not None:
        se = math.sqrt(test_sd ** 2 / test_n + holdout_sd ** 2 / holdout_n)
        z = incr_per_cust / se
        res["z"] = z
        res["p_value_two_sided"] = 2 * (1 - NormalDist().cdf(abs(z)))
        res["ci95_incremental_sales"] = ((incr_per_cust - 1.96 * se) * test_n,
                                         (incr_per_cust + 1.96 * se) * test_n)
    return res


def holdout_size(sd, min_detectable_diff, alpha=0.05, power=0.8, ratio=1.0):
    """Customers needed in the holdout group (test = ratio x holdout) to detect a difference
    in average spend per customer."""
    za = NormalDist().inv_cdf(1 - alpha / 2)
    zb = NormalDist().inv_cdf(power)
    n_h = (za + zb) ** 2 * sd ** 2 * (1 + 1 / ratio) / min_detectable_diff ** 2
    return math.ceil(n_h), math.ceil(n_h * ratio)


def jbp_bridge(current_sales, target_growth, levers: dict) -> pd.DataFrame:
    """levers: name -> expected incremental sales. Shows the gap left after the planned levers."""
    target = current_sales * (1 + target_growth)
    gap = target - current_sales
    rows = [("Current run-rate", current_sales)]
    acc = 0.0
    for n, v in levers.items():
        rows.append((n, v))
        acc += v
    rows.append(("Gap to target (unplanned)", gap - acc))
    rows.append(("Target", target))
    return pd.DataFrame(rows, columns=["item", "sar"])


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", default="../../07-data-analysis-and-kpis/data")
    ap.add_argument("--category", default="Dairy")
    a = ap.parse_args()
    b = load(a.data)
    k = loyalty_kpis(b, category=a.category)
    print(k.round(3).to_string())
    print(decompose_sales(k, 2025, 2026).to_string())
    print(retention(b, 2025, 2026, category=a.category))
    print(switching_matrix(b, a.category, 2025, 2026))
