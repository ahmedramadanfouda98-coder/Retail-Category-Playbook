"""
RFM segmentation (Recency, Frequency, Monetary) with named segments.

Input modes:
  --source synthetic : baskets.csv (customer_id, basket_id, date, sales_incl_vat)
  --source uci       : Online Retail II (UCI) exported to CSV with columns
                       Invoice, StockCode, Description, Quantity, InvoiceDate, Price, Customer ID, Country

Usage:
    python rfm_segmentation.py --source synthetic --data ../../data
    python rfm_segmentation.py --source uci --file online_retail_II.csv
"""
import argparse
import os

import pandas as pd

SEGMENTS = [   # (name, rule on R and F scores 1-5), checked in order
    ("Champions",          lambda r, f: r >= 4 and f >= 4),
    ("Loyal",              lambda r, f: r >= 3 and f >= 4),
    ("Potential loyalist", lambda r, f: r >= 4 and f in (2, 3)),
    ("New",                lambda r, f: r >= 4 and f == 1),
    ("Need attention",     lambda r, f: r == 3 and f in (2, 3)),
    ("At risk",            lambda r, f: r <= 2 and f >= 4),
    ("About to sleep",     lambda r, f: r == 3 and f == 1),
    ("Hibernating",        lambda r, f: r <= 2 and f in (2, 3)),
    ("Lost",               lambda r, f: r <= 2 and f == 1),
]


def load_transactions(source, data=None, file=None):
    if source == "synthetic":
        b = pd.read_csv(os.path.join(data, "baskets.csv"), parse_dates=["date"])
        return b.groupby(["customer_id", "basket_id", "date"], as_index=False).sales_incl_vat.sum() \
                .rename(columns={"basket_id": "order_id", "sales_incl_vat": "value"})
    u = pd.read_csv(file, parse_dates=["InvoiceDate"], encoding="ISO-8859-1")
    u = u.dropna(subset=["Customer ID"])
    u = u[~u.Invoice.astype(str).str.startswith("C") & (u.Quantity > 0) & (u.Price > 0)]
    u["value"] = u.Quantity * u.Price
    t = u.groupby(["Customer ID", "Invoice"], as_index=False).agg(date=("InvoiceDate", "min"), value=("value", "sum"))
    return t.rename(columns={"Customer ID": "customer_id", "Invoice": "order_id"})


def rfm(tx, snapshot=None):
    snapshot = snapshot or tx.date.max() + pd.Timedelta(days=1)
    r = tx.groupby("customer_id").agg(recency_days=("date", lambda d: (snapshot - d.max()).days),
                                      frequency=("order_id", "nunique"), monetary=("value", "sum"))
    # quintile scores; rank first to break ties so qcut always works
    r["R"] = pd.qcut(r.recency_days.rank(method="first"), 5, labels=[5, 4, 3, 2, 1]).astype(int)
    r["F"] = pd.qcut(r.frequency.rank(method="first"), 5, labels=[1, 2, 3, 4, 5]).astype(int)
    r["M"] = pd.qcut(r.monetary.rank(method="first"), 5, labels=[1, 2, 3, 4, 5]).astype(int)
    r["RFM"] = r.R.astype(str) + r.F.astype(str) + r.M.astype(str)
    r["segment"] = [next(n for n, rule in SEGMENTS if rule(a, b)) for a, b in zip(r.R, r.F)]
    return r


def summary(r):
    s = r.groupby("segment").agg(customers=("R", "size"), avg_recency=("recency_days", "mean"),
                                 avg_frequency=("frequency", "mean"), avg_monetary=("monetary", "mean"),
                                 total_value=("monetary", "sum"))
    s["customer_share_%"] = s.customers / s.customers.sum() * 100
    s["value_share_%"] = s.total_value / s.total_value.sum() * 100
    return s.sort_values("total_value", ascending=False).round(1)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", choices=["synthetic", "uci"], default="synthetic")
    ap.add_argument("--data", default="data")
    ap.add_argument("--file", default=None)
    a = ap.parse_args()
    r = rfm(load_transactions(a.source, a.data, a.file))
    pd.set_option("display.width", 200)
    print("RFM segments\n", summary(r).to_string())


if __name__ == "__main__":
    main()
