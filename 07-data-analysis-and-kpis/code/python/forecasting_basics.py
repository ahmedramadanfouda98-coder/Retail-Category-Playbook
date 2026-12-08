"""
Forecasting basics: compare simple methods and measure accuracy.

Methods: naive, seasonal naive (same period last season), moving average,
simple exponential smoothing, and a regression with day-of-week/promo (or
week-of-year/promo) effects. Accuracy: WAPE, MAPE, bias.

Input modes:
  --source synthetic : weekly category units from sales_weekly.csv
  --source rossmann  : daily sales for one store from Rossmann train.csv

Usage:
    python forecasting_basics.py --source synthetic --data ../../data --category Beverages
    python forecasting_basics.py --source rossmann --file train.csv --store 1
"""
import argparse
import os

import numpy as np
import pandas as pd


def accuracy(actual, fc):
    a, f = np.asarray(actual, float), np.asarray(fc, float)
    m = ~np.isnan(f) & (a > 0)
    a, f = a[m], f[m]
    return {"WAPE_%": round(float(np.abs(a - f).sum() / a.sum() * 100), 1),
            "MAPE_%": round(float(np.mean(np.abs(a - f) / a) * 100), 1),
            "bias_%": round(float((f.sum() - a.sum()) / a.sum() * 100), 1)}


def ses(train, alpha=0.3):
    level = train[0]
    for x in train[1:]:
        level = alpha * x + (1 - alpha) * level
    return level


def regression_forecast(train_df, test_df, season_col, y="y"):
    """OLS on dummies of the season column + promo flag."""
    full = pd.concat([train_df, test_df])
    X = pd.get_dummies(full[[season_col]].astype(str), drop_first=True).astype(float)
    X["promo"] = full["promo"].astype(float)
    X["trend"] = np.arange(len(full)) / len(full)
    X.insert(0, "const", 1.0)
    Xtr, Xte = X.iloc[:len(train_df)].to_numpy(), X.iloc[len(train_df):].to_numpy()
    beta, *_ = np.linalg.lstsq(Xtr, train_df[y].to_numpy(float), rcond=None)
    return Xte @ beta


def run(series, season_len, season_col, horizon):
    s = series.reset_index(drop=True)
    train, test = s.iloc[:-horizon], s.iloc[-horizon:]
    y_tr = train.y.to_numpy(float)
    res = {}
    res["naive"] = np.repeat(y_tr[-1], horizon)
    res["seasonal_naive"] = s.y.shift(season_len).iloc[-horizon:].to_numpy()
    res["moving_avg_4"] = np.repeat(y_tr[-4:].mean(), horizon)
    res["ses_alpha_0.3"] = np.repeat(ses(y_tr, 0.3), horizon)
    res["regression"] = regression_forecast(train, test, season_col)
    table = pd.DataFrame({k: accuracy(test.y, v) for k, v in res.items()}).T
    return table.sort_values("WAPE_%"), pd.DataFrame({"actual": test.y.to_numpy(), **res})


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", choices=["synthetic", "rossmann"], default="synthetic")
    ap.add_argument("--data", default="data")
    ap.add_argument("--file", default=None)
    ap.add_argument("--category", default="Beverages")
    ap.add_argument("--store", type=int, default=1)
    a = ap.parse_args()
    if a.source == "synthetic":
        s = pd.read_csv(os.path.join(a.data, "sales_weekly.csv"))
        p = pd.read_csv(os.path.join(a.data, "products.csv"))
        s = s.merge(p[["sku", "category"]], on="sku")
        s = s[s.category == a.category]
        w = s.groupby(["year", "week"]).agg(y=("units", "sum"), promo=("promo_flag", "mean")).reset_index()
        w["promo"] = (w.promo > 0.15).astype(int)
        w["woy"] = w.week
        table, detail = run(w, season_len=52, season_col="woy", horizon=12)
    else:
        r = pd.read_csv(a.file, parse_dates=["Date"], dtype={"StateHoliday": str})
        r = r[(r.Store == a.store) & (r.Open == 1)].sort_values("Date")
        d = r.rename(columns={"Sales": "y", "Promo": "promo"})[["Date", "y", "promo", "DayOfWeek"]]
        table, detail = run(d, season_len=6, season_col="DayOfWeek", horizon=42)   # 6 open days/week
    print("Forecast accuracy on hold-out (lower WAPE is better):\n", table.to_string())
    print("\nFirst rows of hold-out:\n", detail.head(8).round(0).to_string(index=False))


if __name__ == "__main__":
    main()
