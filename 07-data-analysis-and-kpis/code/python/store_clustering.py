"""
Store clustering with k-means on standardized store features.

Input modes:
  --source synthetic : features from sales_weekly.csv, stores.csv, products.csv
  --source rossmann  : features from Rossmann train.csv + store.csv

Usage:
    python store_clustering.py --source synthetic --data ../../data --k 3
    python store_clustering.py --source rossmann --data /path/rossmann --k 5

Uses scikit-learn if installed, otherwise a small numpy k-means.
"""
import argparse
import os

import numpy as np
import pandas as pd


def kmeans_np(X, k, n_init=10, iters=100, seed=0):
    rng = np.random.default_rng(seed)
    best = (None, None, np.inf)
    for _ in range(n_init):
        C = X[rng.choice(len(X), k, replace=False)]
        for _ in range(iters):
            lab = ((X[:, None, :] - C[None]) ** 2).sum(-1).argmin(1)
            newC = np.array([X[lab == j].mean(0) if (lab == j).any() else C[j] for j in range(k)])
            if np.allclose(newC, C):
                break
            C = newC
        inertia = ((X - C[lab]) ** 2).sum()
        if inertia < best[2]:
            best = (lab, C, inertia)
    return best


def cluster(features, k, seed=0):
    X = features.to_numpy(float)
    X = (X - X.mean(0)) / X.std(0)                 # z-score so no feature dominates
    try:
        from sklearn.cluster import KMeans
        from sklearn.metrics import silhouette_score
        km = KMeans(n_clusters=k, n_init=10, random_state=seed).fit(X)
        labels, inertia = km.labels_, km.inertia_
        sil = silhouette_score(X, labels) if 1 < k < len(X) else np.nan
    except ImportError:
        labels, _, inertia = kmeans_np(X, k, seed=seed)
        sil = np.nan
    return labels, inertia, sil


def synthetic_features(data):
    s = pd.read_csv(os.path.join(data, "sales_weekly.csv"))
    p = pd.read_csv(os.path.join(data, "products.csv"))
    st = pd.read_csv(os.path.join(data, "stores.csv")).set_index("store_id")
    s = s[s.year == s.year.max()].merge(p[["sku", "category", "brand_type"]], on="sku")
    f = pd.DataFrame(index=st.index)
    f["weekly_sales"] = s.groupby("store_id").sales_net.sum() / 52
    f["sales_per_sqm"] = f.weekly_sales / st.selling_area_sqm
    mix = s.pivot_table(index="store_id", columns="category", values="sales_net", aggfunc="sum")
    f = f.join(mix.div(mix.sum(axis=1), axis=0).add_prefix("mix_"))
    pl = s.groupby(["store_id", "brand_type"]).sales_net.sum().unstack()
    f["pl_share"] = pl["PL"] / pl.sum(axis=1)
    pr = s.groupby(["store_id", "promo_flag"]).units.mean().unstack()
    f["promo_uplift"] = pr[1] / pr[0] - 1
    return f.dropna()


def rossmann_features(data):
    t = pd.read_csv(os.path.join(data, "train.csv"), dtype={"StateHoliday": str})
    st = pd.read_csv(os.path.join(data, "store.csv")).set_index("Store")
    t = t[(t.Open == 1) & (t.Sales > 0)]
    f = t.groupby("Store").agg(avg_sales=("Sales", "mean"), avg_customers=("Customers", "mean"))
    f["avg_ticket"] = f.avg_sales / f.avg_customers
    pr = t.groupby(["Store", "Promo"]).Sales.mean().unstack()
    f["promo_uplift"] = pr[1] / pr[0] - 1
    f["saturday_share"] = t[t.DayOfWeek == 6].groupby("Store").Sales.sum() / t.groupby("Store").Sales.sum()
    f["log_comp_distance"] = np.log1p(st.CompetitionDistance.fillna(st.CompetitionDistance.median()))
    return f.dropna()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", choices=["synthetic", "rossmann"], default="synthetic")
    ap.add_argument("--data", default="data")
    ap.add_argument("--k", type=int, default=3)
    a = ap.parse_args()
    f = synthetic_features(a.data) if a.source == "synthetic" else rossmann_features(a.data)
    print("Choosing k (elbow / silhouette):")
    for k in range(2, min(8, len(f))):
        _, inertia, sil = cluster(f, k)
        print(f"  k={k}: inertia={inertia:,.1f} silhouette={sil:.3f}")
    labels, _, _ = cluster(f, a.k)
    f["cluster"] = labels
    pd.set_option("display.width", 200)
    print(f"\nCluster profiles (k={a.k}, mean of each feature):")
    print(f.groupby("cluster").mean().round(3).join(f.cluster.value_counts().rename("stores")).to_string())


if __name__ == "__main__":
    main()
