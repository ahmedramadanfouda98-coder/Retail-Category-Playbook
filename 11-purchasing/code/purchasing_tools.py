"""Purchasing toolkit: net-net cost, value of payment terms, early-payment discount
rate, rebate tiers, justified cost increase, landed cost, supplier scorecard.

Run the scorecard on the playbook's SYNTHETIC data:
    python purchasing_tools.py --data ../../07-data-analysis-and-kpis/data
"""
from __future__ import annotations
import argparse
import numpy as np
import pandas as pd


# ---------- net-net cost ----------
def net_net_cost(list_price, invoice_disc=0.0, pct_off_invoice=None, fixed_fees_per_unit=0.0,
                 payment_days_extra=0, cost_of_capital=0.08):
    """pct_off_invoice: dict name -> % of invoice price (logistics allowance, rebates...).
    Returns a waterfall list of (step, value, running cost)."""
    pct_off_invoice = pct_off_invoice or {}
    inv = list_price * (1 - invoice_disc)
    steps = [("List price", list_price, list_price), ("Invoice discount", inv - list_price, inv)]
    run = inv
    for name, pct in pct_off_invoice.items():
        v = -inv * pct
        run += v
        steps.append((name, v, run))
    if fixed_fees_per_unit:
        run -= fixed_fees_per_unit
        steps.append(("Fixed fees per unit", -fixed_fees_per_unit, run))
    if payment_days_extra:
        v = -inv * cost_of_capital * payment_days_extra / 365
        run += v
        steps.append(("Extra payment days value", v, run))
    return steps


# ---------- payment terms ----------
def early_payment_rate(discount, discount_days, net_days):
    """Annualized return of taking an early-payment discount (e.g. 2/10 net 60)."""
    return discount / (1 - discount) * 365 / (net_days - discount_days)


def value_of_terms(annual_purchases, days_change, cost_of_capital=0.08):
    cash = annual_purchases * days_change / 365
    return cash, cash * cost_of_capital


def cash_conversion_cycle(dio, dso, dpo):
    return dio + dso - dpo


# ---------- rebates ----------
def tier_rebate(purchases, base, tiers, retro=True):
    """tiers: list of (growth_threshold, rate) ascending, e.g. [(0.05, .015), (0.10, .025)].
    retro=True: rate applies to all purchases once reached; else only to the growth part."""
    g = purchases / base - 1
    rate = 0.0
    for thr, r in tiers:
        if g >= thr:
            rate = r
    return purchases * rate if retro else max(0.0, purchases - base) * rate


# ---------- cost price analysis ----------
def justified_increase(weights: dict, changes: dict) -> float:
    """weights: cost structure shares (sum 1); changes: % change per component."""
    return sum(weights[k] * changes.get(k, 0.0) for k in weights)


def landed_cost(fob_fx, fx_rate, freight, insurance_rate, duty_rate, clearance, inland, units):
    fob = fob_fx * fx_rate
    insurance = (fob + freight) * insurance_rate
    cif = fob + freight + insurance
    duty = cif * duty_rate
    total = cif + duty + clearance + inland
    return {"fob_sar": fob, "freight": freight, "insurance": insurance, "cif": cif,
            "duty": duty, "clearance": clearance, "inland": inland,
            "landed_total": total, "per_unit": total / units}


# ---------- supplier scorecard ----------
WEIGHTS = {"fill_rate_units": 0.15, "otif": 0.15, "lt_reliability": 0.10, "quality": 0.15,
           "gp_growth": 0.10, "net_net_margin": 0.10, "promo_compliance": 0.10,
           "invoice_accuracy": 0.15}

# thresholds for scores 2, 3, 4, 5 (higher is better); lt_reliability = share within +-1 day
THRESHOLDS = {
    "fill_rate_units": [0.90, 0.94, 0.97, 0.99],
    "otif": [0.70, 0.80, 0.90, 0.95],
    "lt_reliability": [0.60, 0.70, 0.80, 0.90],
    "quality": [0.97, 0.98, 0.99, 0.995],
    "gp_growth": [-0.05, 0.0, 0.05, 0.10],
    "net_net_margin": [0.18, 0.22, 0.26, 0.30],
    "promo_compliance": [0.70, 0.80, 0.90, 0.95],
    "invoice_accuracy": [0.90, 0.95, 0.98, 0.99],
}


def score(value, thr):
    return 1 + sum(value >= t for t in thr)


def scorecard(kpis: pd.DataFrame, weights=WEIGHTS, thresholds=THRESHOLDS) -> pd.DataFrame:
    out = kpis.copy()
    for k in weights:
        out[f"s_{k}"] = out[k].apply(lambda v: score(v, thresholds[k]))
    out["total_score"] = sum(out[f"s_{k}"] * w for k, w in weights.items())
    out["rating"] = pd.cut(out["total_score"], [0, 2.5, 3.5, 4.25, 5.01],
                           labels=["Red: improvement plan", "Amber", "Green", "Strategic partner"])
    return out.sort_values("total_score", ascending=False)


def service_kpis(po: pd.DataFrame) -> pd.DataFrame:
    po = po.copy()
    for c in ["order_date", "due_date", "delivered_date"]:
        po[c] = pd.to_datetime(po[c])
    po["lt_days"] = (po["delivered_date"] - po["order_date"]).dt.days
    po["promised_days"] = (po["due_date"] - po["order_date"]).dt.days
    po["on_time"] = po["delivered_date"] <= po["due_date"]
    po["in_full"] = po["qty_delivered"] >= po["qty_ordered"]
    po["otif_line"] = po["on_time"] & po["in_full"]
    po["within1"] = (po["lt_days"] - po["promised_days"]).abs() <= 1
    po["shipped_capped"] = np.minimum(po["qty_delivered"], po["qty_ordered"])
    g = po.groupby("supplier")
    return pd.DataFrame({
        "lines": g.size(),
        "fill_rate_units": g["shipped_capped"].sum() / g["qty_ordered"].sum(),
        "fill_rate_lines": g["in_full"].mean(),
        "otif": g["otif_line"].mean(),
        "lt_mean": g["lt_days"].mean(),
        "lt_sd": g["lt_days"].std(),
        "lt_reliability": g["within1"].mean(),
    })


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", default="../../07-data-analysis-and-kpis/data")
    a = ap.parse_args()
    po = pd.read_csv(f"{a.data}/po_lines.csv")
    k = service_kpis(po)
    # Commercial and quality KPIs are not in the synthetic PO table: SYNTHETIC values for practice
    rng = np.random.default_rng(7)
    n = len(k)
    k["quality"] = rng.uniform(0.975, 0.998, n).round(3)
    k["gp_growth"] = rng.uniform(-0.04, 0.12, n).round(3)
    k["net_net_margin"] = rng.uniform(0.19, 0.31, n).round(3)
    k["promo_compliance"] = rng.uniform(0.75, 0.97, n).round(3)
    k["invoice_accuracy"] = rng.uniform(0.93, 0.995, n).round(3)
    sc = scorecard(k)
    print(sc[["lines", "fill_rate_units", "otif", "lt_reliability", "quality", "gp_growth",
              "net_net_margin", "total_score", "rating"]].round(3).to_string())
