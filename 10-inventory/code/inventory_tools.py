"""Inventory toolkit for category / supply teams.

Functions: ABC-XYZ, safety stock (demand and lead-time variability), reorder point,
order-up-to level, fill rate via the normal loss function, newsvendor quantity,
EOQ, suggested order with case pack and MOQ, phantom-stock flag, expiry risk,
Croston forecast for intermittent demand, FEFO
expiry waste by lot, markdown vs waste economics.

Run on the playbook's SYNTHETIC data:
    python inventory_tools.py --data ../../07-data-analysis-and-kpis/data
"""
from __future__ import annotations
import argparse
import math
import numpy as np
import pandas as pd
from statistics import NormalDist

N = NormalDist()


# ---------- classification ----------
def xyz_class(cv: float, x: float = 0.5, y: float = 1.0) -> str:
    """X = stable, Y = variable, Z = erratic, by coefficient of variation of demand."""
    if np.isnan(cv):
        return "Z"
    return "X" if cv < x else ("Y" if cv < y else "Z")


def abc_class_by_value(values: pd.Series, a: float = 0.8, b: float = 0.95) -> pd.Series:
    """Item gets the class of the band its cumulative share STARTS in."""
    s = values.sort_values(ascending=False)
    start = (s.cumsum() - s) / s.sum()
    cls = np.where(start < a, "A", np.where(start < b, "B", "C"))
    return pd.Series(cls, index=s.index).reindex(values.index)


def abc_xyz(weekly: pd.DataFrame, item="sku", period="week", qty="units", value="value") -> pd.DataFrame:
    """weekly: one row per item x period (fill missing periods with 0 before calling)."""
    g = weekly.groupby(item)
    out = pd.DataFrame({
        "value": g[value].sum(),
        "mean_qty": g[qty].mean(),
        "sd_qty": g[qty].std(ddof=1),
    })
    out["cv"] = out["sd_qty"] / out["mean_qty"].replace(0, np.nan)
    out["abc"] = abc_class_by_value(out["value"])
    out["xyz"] = out["cv"].apply(xyz_class)
    out["cell"] = out["abc"] + out["xyz"]
    return out.sort_values("value", ascending=False)


POLICY = {
    "AX": "Auto-replenish, tight safety stock, frequent small orders, VMI candidate",
    "AY": "Auto-replenish with seasonal/promo overlays; review forecast weekly",
    "AZ": "Planner review every order; higher safety stock or supplier buffer; find cause of volatility",
    "BX": "Auto-replenish, standard parameters",
    "BY": "Auto-replenish, standard parameters, monthly review",
    "BZ": "Min/max with manual check; consider fewer stores ranging it",
    "CX": "Auto-replenish, larger less frequent orders (cut ordering cost)",
    "CY": "Min/max, low service target",
    "CZ": "Order on demand or delist candidate; range in fewer stores",
}


# ---------- safety stock and reorder ----------
def z_for(service: float) -> float:
    return N.inv_cdf(service)


def safety_stock(service, d_mean, d_sd, lt_mean, lt_sd=0.0, review=0.0):
    """Units. Demand per day, lead time and review period in days.
    Combines demand variability over (R+L) and lead-time variability."""
    exposure = lt_mean + review
    sigma = math.sqrt(exposure * d_sd ** 2 + (d_mean ** 2) * lt_sd ** 2)
    return z_for(service) * sigma, sigma


def reorder_point(service, d_mean, d_sd, lt_mean, lt_sd=0.0):
    ss, _ = safety_stock(service, d_mean, d_sd, lt_mean, lt_sd)
    return d_mean * lt_mean + ss, ss


def order_up_to(service, d_mean, d_sd, lt_mean, lt_sd, review):
    ss, _ = safety_stock(service, d_mean, d_sd, lt_mean, lt_sd, review)
    return d_mean * (lt_mean + review) + ss, ss


def loss_g(z: float) -> float:
    """Standard normal loss function G(z) = phi(z) - z(1 - Phi(z))."""
    return N.pdf(z) - z * (1 - N.cdf(z))


def fill_rate(service, sigma_exposure, order_qty):
    """Expected fill rate per replenishment cycle for normal demand."""
    z = z_for(service)
    esc = sigma_exposure * loss_g(z)  # expected shortage per cycle (units)
    return 1 - esc / order_qty, esc


def newsvendor(mean, sd, price_net, cost, salvage=0.0):
    """Single-period buy (fresh, seasonal, fashion). Returns qty and critical ratio."""
    cu = price_net - cost          # margin lost per unit short
    co = cost - salvage            # loss per unit left over
    cr = cu / (cu + co)
    return mean + sd * z_for(cr), cr


def eoq(annual_demand, order_cost, unit_cost, holding_rate):
    return math.sqrt(2 * annual_demand * order_cost / (unit_cost * holding_rate))


def suggested_order(out_level, on_hand, on_order, backorders=0, case_pack=1, moq=0):
    need = max(0.0, out_level - on_hand - on_order + backorders)
    if need == 0:
        return 0
    cases = math.ceil(need / case_pack)
    return max(cases * case_pack, moq)


# ---------- availability and freshness ----------
def phantom_flag(daily_rate, zero_days, threshold=0.01):
    """Probability of seeing `zero_days` consecutive zero-sale days if stock really
    were on the shelf (Poisson). Flag if below threshold."""
    p = math.exp(-daily_rate * zero_days)
    return p, p < threshold


def expiry_risk(on_hand, daily_sales, days_to_expiry):
    """Units expected to expire if nothing changes (FEFO, constant sales)."""
    sellable = daily_sales * days_to_expiry
    at_risk = max(0.0, on_hand - sellable)
    return at_risk, (on_hand / sellable if sellable > 0 else float("inf"))


def fefo_waste(lots, daily_sales):
    """lots: list of (units, days_to_expiry). Sell earliest-expiry first at a constant
    daily rate. Returns per-lot expected sold and waste."""
    used = 0.0
    out = []
    for units, days in sorted(lots, key=lambda x: x[1]):
        capacity = max(0.0, daily_sales * days - used)
        sold = min(units, capacity)
        used += sold
        out.append({"units": units, "days": days, "sold": sold, "waste": units - sold})
    return out


def markdown_options(units, days_left, net_price, cost, options):
    """options: list of (discount, expected_units_sold_in_days_left). Returns GP per option
    (waste valued at cost, salvage 0)."""
    res = []
    for disc, sold in options:
        sold = min(sold, units)
        p = net_price * (1 - disc)
        res.append({"discount": disc, "sold": sold, "waste": units - sold,
                    "gp": round(sold * (p - cost) - (units - sold) * cost, 2)})
    return res


def croston(demand, alpha=0.1):
    """Croston's method for intermittent demand. Returns per-period forecast."""
    demand = list(demand)
    first = next((i for i, d in enumerate(demand) if d > 0), None)
    if first is None:
        return 0.0
    z, p, q = demand[first], first + 1, 1
    for d in demand[first + 1:]:
        if d > 0:
            z = alpha * d + (1 - alpha) * z
            p = alpha * q + (1 - alpha) * p
            q = 1
        else:
            q += 1
    return z / p


# ---------- run on synthetic data ----------
def run(data_dir: str, service: float = 0.95, lt_days: float = 4, lt_sd: float = 1, review: float = 7):
    s = pd.read_csv(f"{data_dir}/sales_weekly.csv")
    p = pd.read_csv(f"{data_dir}/products.csv")
    last = s[(s.year == s.year.max())]
    weeks = sorted(last.week.unique())[-26:]
    w = last[last.week.isin(weeks)].groupby(["sku", "week"], as_index=False).agg(
        units=("units", "sum"), value=("sales_net", "sum"))
    full = pd.MultiIndex.from_product([w.sku.unique(), weeks], names=["sku", "week"])
    w = w.set_index(["sku", "week"]).reindex(full, fill_value=0).reset_index()
    t = abc_xyz(w)
    t["d_day"] = t["mean_qty"] / 7
    t["sd_day"] = t["sd_qty"] / math.sqrt(7)
    t[["ss_units", "sigma"]] = t.apply(
        lambda r: pd.Series(safety_stock(service, r.d_day, r.sd_day, lt_days, lt_sd, review)), axis=1)
    t["out_level"] = t.d_day * (lt_days + review) + t.ss_units
    t = t.join(p.set_index("sku")[["sku_name", "category"]])
    print(pd.crosstab(t.abc, t.xyz, margins=True))
    cols = ["sku_name", "category", "cell", "mean_qty", "cv", "ss_units", "out_level"]
    print(t[cols].head(15).round(2).to_string())
    return t


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", default="../../07-data-analysis-and-kpis/data")
    ap.add_argument("--service", type=float, default=0.95)
    a = ap.parse_args()
    run(a.data, a.service)
