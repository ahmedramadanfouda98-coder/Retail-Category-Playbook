"""
Market basket analysis: support, confidence and lift for item pairs.

Two input modes:
  --source synthetic : baskets.csv from generate_synthetic_data.py (item = sub_category or sku)
  --source instacart : order_products__prior.csv + products.csv (+ aisles.csv) from the
                       Instacart Market Basket Analysis dataset (item = aisle or product)

Usage:
    python basket_analysis.py --source synthetic --data ../../data --level sub_category
    python basket_analysis.py --source instacart --data /path/instacart --level aisle --sample 200000

Definitions (A -> B):
    support(A,B)   = baskets with A and B / all baskets
    confidence     = support(A,B) / support(A)        "of baskets with A, share that also have B"
    lift           = confidence / support(B)           > 1: bought together more than by chance
"""
import argparse
import itertools
import os
from collections import Counter

import pandas as pd


def load_lines(source, data, level, sample=None):
    if source == "synthetic":
        b = pd.read_csv(os.path.join(data, "baskets.csv"))
        p = pd.read_csv(os.path.join(data, "products.csv"))
        b = b.merge(p[["sku", "sub_category", "category"]], on="sku")
        return b[["basket_id", level]].rename(columns={level: "item"}).drop_duplicates()
    op = pd.read_csv(os.path.join(data, "order_products__prior.csv"), usecols=["order_id", "product_id"])
    if sample:
        keep = op.order_id.drop_duplicates().sample(sample, random_state=1)
        op = op[op.order_id.isin(keep)]
    pr = pd.read_csv(os.path.join(data, "products.csv"))
    if level == "aisle":
        ai = pd.read_csv(os.path.join(data, "aisles.csv"))
        pr = pr.merge(ai, on="aisle_id")
        col = "aisle"
    else:
        col = "product_name"
    op = op.merge(pr[["product_id", col]], on="product_id")
    return op.rename(columns={"order_id": "basket_id", col: "item"})[["basket_id", "item"]].drop_duplicates()


def pair_rules(lines, min_support=0.005, top_items=300):
    n = lines.basket_id.nunique()
    item_cnt = lines.item.value_counts()
    keep = set(item_cnt.head(top_items).index)                 # limit pairs for speed
    lines = lines[lines.item.isin(keep)]
    pairs = Counter()
    for _, items in lines.groupby("basket_id").item:
        for a, b in itertools.combinations(sorted(set(items)), 2):
            pairs[(a, b)] += 1
    rows = []
    for (a, b), c in pairs.items():
        sup = c / n
        if sup < min_support:
            continue
        sa, sb = item_cnt[a] / n, item_cnt[b] / n
        for x, y, sx, sy in ((a, b, sa, sb), (b, a, sb, sa)):
            conf = sup / sx
            rows.append(dict(antecedent=x, consequent=y, support=sup, confidence=conf,
                             lift=conf / sy, baskets_together=c))
    return pd.DataFrame(rows).sort_values("lift", ascending=False)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", choices=["synthetic", "instacart"], default="synthetic")
    ap.add_argument("--data", default="data")
    ap.add_argument("--level", default="sub_category")
    ap.add_argument("--min_support", type=float, default=0.005)
    ap.add_argument("--sample", type=int, default=None)
    a = ap.parse_args()
    lines = load_lines(a.source, a.data, a.level, a.sample)
    rules = pair_rules(lines, a.min_support)
    pd.set_option("display.width", 200)
    print(f"Baskets: {lines.basket_id.nunique():,}  items: {lines.item.nunique():,}")
    print(rules.head(20).round(3).to_string(index=False))


if __name__ == "__main__":
    main()
