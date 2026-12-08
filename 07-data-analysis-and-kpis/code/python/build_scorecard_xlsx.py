"""
Build the Excel category scorecard template (with live formulas) from the
synthetic dataset.

Usage:
    python generate_synthetic_data.py --out ../../data
    python build_scorecard_xlsx.py --data ../../data --out ../../templates/category-scorecard.xlsx

Sheets:
    README     how to use
    Data       weekly SKU rows (all stores summed)        <- replace with your data
    Plan       weekly plan by category                     <- replace with your plan
    Scorecard  pick Year + Week; KPIs vs LW, LY, Plan, YTD (SUMIFS formulas)
    SKU_ABC    52-week ABC by sales and GP, ROS, status (formulas)
"""
import argparse
import os

import pandas as pd
from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

HEAD = PatternFill("solid", fgColor="1F3864")
INPUT = PatternFill("solid", fgColor="FFF2CC")
WHITE = Font(color="FFFFFF", bold=True)
GREEN = PatternFill("solid", fgColor="C6EFCE")
RED = PatternFill("solid", fgColor="FFC7CE")


def header(ws, row, values):
    for j, v in enumerate(values, 1):
        c = ws.cell(row=row, column=j, value=v)
        c.fill, c.font = HEAD, WHITE
        c.alignment = Alignment(wrap_text=True, vertical="center")


def build(data, out):
    s = pd.read_csv(os.path.join(data, "sales_weekly.csv"))
    p = pd.read_csv(os.path.join(data, "products.csv"))
    plan = pd.read_csv(os.path.join(data, "plan_weekly.csv"))
    s = s.merge(p[["sku", "category", "sub_category", "unit_cost"]], on="sku")
    s["promo_sales"] = s.sales_net * s.promo_flag
    s["on_hand_cost"] = s.on_hand_units * s.unit_cost
    d = s.groupby(["year", "week", "category", "sub_category", "sku"]).agg(
        units=("units", "sum"), sales=("sales_net", "sum"), cost=("cost", "sum"),
        promo_sales=("promo_sales", "sum"), on_hand_units=("on_hand_units", "sum"),
        on_hand_cost=("on_hand_cost", "sum"), oos_store_weeks=("oos_flag", "sum"),
        store_weeks=("store_id", "size")).reset_index()

    wb = Workbook()
    # README
    ws = wb.active
    ws.title = "README"
    lines = [
        "Category Scorecard template - SYNTHETIC DATA (invented, for practice only)",
        "",
        "1. Replace the Data sheet with your weekly SKU data (same columns, one row per SKU per week).",
        "2. Replace the Plan sheet with your plan by category and week.",
        "3. On Scorecard, type the Year in B2 and Week in B3 (yellow cells). Everything recalculates.",
        "4. SKU_ABC ranks SKUs over the 52 weeks ending at the selected week.",
        "Sales are net of VAT. GP = Sales - Cost. Keys: WeekKey = Year*100 + Week.",
        "Formulas and KPI definitions: 07-data-analysis-and-kpis/kpi-library.md in the playbook repo.",
    ]
    for i, t in enumerate(lines, 1):
        ws.cell(row=i, column=1, value=t).font = Font(bold=(i == 1))
    ws.column_dimensions["A"].width = 110

    # Data
    ws = wb.create_sheet("Data")
    cols = ["Year", "Week", "WeekKey", "Category", "SubCategory", "SKU", "Units", "Sales", "Cost", "GP",
            "PromoSales", "OnHandUnits", "OnHandCost", "OOSStoreWeeks", "StoreWeeks"]
    header(ws, 1, cols)
    for i, r in enumerate(d.itertuples(index=False), 2):
        ws.append([r.year, r.week, None, r.category, r.sub_category, r.sku, r.units, round(r.sales, 2),
                   round(r.cost, 2), None, round(r.promo_sales, 2), r.on_hand_units, round(r.on_hand_cost, 2),
                   r.oos_store_weeks, r.store_weeks])
        ws.cell(row=i, column=3, value=f"=A{i}*100+B{i}")
        ws.cell(row=i, column=10, value=f"=H{i}-I{i}")
    n = len(d) + 1
    ws.freeze_panes = "A2"

    # Plan
    wp = wb.create_sheet("Plan")
    header(wp, 1, ["Year", "Week", "WeekKey", "Category", "PlanSales", "PlanGP"])
    for i, r in enumerate(plan.itertuples(index=False), 2):
        wp.append([r.year, r.week, f"=A{i}*100+B{i}", r.category, r.plan_sales_net, r.plan_gp])
    m = len(plan) + 1

    rng = lambda col: f"Data!${col}$2:${col}${n}"
    prng = lambda col: f"Plan!${col}$2:${col}${m}"

    # Scorecard
    sc = wb.create_sheet("Scorecard")
    sc["A1"] = "CATEGORY SCORECARD (synthetic data)"
    sc["A1"].font = Font(bold=True, size=14)
    sc["A2"], sc["B2"] = "Year", int(d.year.max())
    sc["A3"], sc["B3"] = "Week", 20
    for c in ("B2", "B3"):
        sc[c].fill = INPUT
    sc["D2"], sc["E2"] = "TW key", "=B2*100+B3"
    sc["D3"], sc["E3"] = "LW key", "=IF(B3=1,(B2-1)*100+52,B2*100+B3-1)"
    sc["D4"], sc["E4"] = "LY key", "=(B2-1)*100+B3"
    sc["G2"], sc["H2"] = "YTD start", "=B2*100+1"
    sc["G3"], sc["H3"] = "LY YTD start", "=(B2-1)*100+1"
    sc["G4"], sc["H4"] = "4-wk start", "=IF(B3>3,B2*100+B3-3,(B2-1)*100+52+B3-3)"

    cats = sorted(d.category.unique())
    kpis = ["Category", "Sales TW", "Sales LW", "vs LW %", "Sales LY", "vs LY %", "Plan", "vs Plan %",
            "GP TW", "GM % TW", "GM % LY", "GM pts vs LY", "Units TW", "Promo share %", "In-stock %",
            "Days of cover", "Sales YTD", "YTD vs LY %", "Share of total %"]
    header(sc, 6, kpis)
    first, last = 7, 7 + len(cats) - 1
    for i, cat in enumerate(cats, first):
        A = f"$A{i}"
        sumifs = lambda col, key: f"SUMIFS({rng(col)},{rng('D')},{A},{rng('C')},{key})"
        sc.cell(row=i, column=1, value=cat)
        f = {
            2: f"={sumifs('H', '$E$2')}",
            3: f"={sumifs('H', '$E$3')}",
            4: f"=IFERROR(B{i}/C{i}-1,\"\")",
            5: f"={sumifs('H', '$E$4')}",
            6: f"=IFERROR(B{i}/E{i}-1,\"\")",
            7: f"=SUMIFS({prng('E')},{prng('D')},{A},{prng('C')},$E$2)",
            8: f"=IFERROR(B{i}/G{i}-1,\"\")",
            9: f"={sumifs('J', '$E$2')}",
            10: f"=IFERROR(I{i}/B{i},\"\")",
            11: f"=IFERROR({sumifs('J', '$E$4')}/E{i},\"\")",
            12: f"=IFERROR((J{i}-K{i})*100,\"\")",
            13: f"={sumifs('G', '$E$2')}",
            14: f"=IFERROR({sumifs('K', '$E$2')}/B{i},\"\")",
            15: f"=IFERROR(1-{sumifs('N', '$E$2')}/{sumifs('O', '$E$2')},\"\")",
            16: (f"=IFERROR({sumifs('L', '$E$2')}/(SUMIFS({rng('G')},{rng('D')},{A},{rng('C')},\">=\"&$H$4,"
                 f"{rng('C')},\"<=\"&$E$2)/28),\"\")"),
            17: f"=SUMIFS({rng('H')},{rng('D')},{A},{rng('C')},\">=\"&$H$2,{rng('C')},\"<=\"&$E$2)",
            18: (f"=IFERROR(Q{i}/SUMIFS({rng('H')},{rng('D')},{A},{rng('C')},\">=\"&$H$3,"
                 f"{rng('C')},\"<=\"&$E$4)-1,\"\")"),
            19: f"=IFERROR(B{i}/SUM($B${first}:$B${last}),\"\")",
        }
        for col, formula in f.items():
            sc.cell(row=i, column=col, value=formula)
    t = last + 1
    sc.cell(row=t, column=1, value="TOTAL").font = Font(bold=True)
    for col in (2, 3, 5, 7, 9, 13, 17):
        L = get_column_letter(col)
        sc.cell(row=t, column=col, value=f"=SUM({L}{first}:{L}{last})")
    for col, frm in {4: f"=IFERROR(B{t}/C{t}-1,\"\")", 6: f"=IFERROR(B{t}/E{t}-1,\"\")",
                     8: f"=IFERROR(B{t}/G{t}-1,\"\")", 10: f"=IFERROR(I{t}/B{t},\"\")"}.items():
        sc.cell(row=t, column=col, value=frm)
    for row in sc.iter_rows(min_row=first, max_row=t, min_col=2, max_col=19):
        for c in row:
            c.number_format = "0.0%" if c.column in (4, 6, 8, 10, 11, 14, 15, 18, 19) else "#,##0.0"
    for L in ("D", "F", "H"):
        sc.conditional_formatting.add(f"{L}{first}:{L}{t}", CellIsRule(operator="lessThan", formula=["0"], fill=RED))
        sc.conditional_formatting.add(f"{L}{first}:{L}{t}", CellIsRule(operator="greaterThanOrEqual", formula=["0"], fill=GREEN))
    sc.conditional_formatting.add(f"O{first}:O{last}", CellIsRule(operator="lessThan", formula=["0.95"], fill=RED))
    for j in range(1, 20):
        sc.column_dimensions[get_column_letter(j)].width = 13
    sc.column_dimensions["A"].width = 16

    # SKU_ABC
    ab = wb.create_sheet("SKU_ABC")
    ab["A1"], ab["B1"] = "52-week window ends at key", "=Scorecard!E2"
    ab["A2"], ab["B2"] = "Window starts at key", "=IF(Scorecard!B3=52,Scorecard!B2*100+1,(Scorecard!B2-1)*100+Scorecard!B3+1)"
    cols = ["SKU", "Category", "Sales 52w", "GP 52w", "Units 52w", "Store-weeks", "ROS", "Rank in cat (sales)",
            "Cum share sales", "ABC sales", "Rank in cat (GP)", "Cum share GP", "ABC GP", "ABC", "Status"]
    header(ab, 4, cols)
    skus = d[["sku", "category"]].drop_duplicates().sort_values(["category", "sku"])
    f0, l0 = 5, 5 + len(skus) - 1
    for i, r in enumerate(skus.itertuples(index=False), f0):
        win = f"{rng('F')},$A{i},{rng('C')},\">=\"&$B$2,{rng('C')},\"<=\"&$B$1"
        ab.cell(row=i, column=1, value=r.sku)
        ab.cell(row=i, column=2, value=r.category)
        ab.cell(row=i, column=3, value=f"=SUMIFS({rng('H')},{win})")
        ab.cell(row=i, column=4, value=f"=SUMIFS({rng('J')},{win})")
        ab.cell(row=i, column=5, value=f"=SUMIFS({rng('G')},{win})")
        ab.cell(row=i, column=6, value=f"=SUMIFS({rng('O')},{win})")
        ab.cell(row=i, column=7, value=f"=IFERROR(E{i}/F{i},0)")
        ab.cell(row=i, column=8, value=f"=COUNTIFS($B${f0}:$B${l0},B{i},$C${f0}:$C${l0},\">\"&C{i})+1")
        ab.cell(row=i, column=9, value=(f"=(SUMIFS($C${f0}:$C${l0},$B${f0}:$B${l0},B{i},$C${f0}:$C${l0},\">\"&C{i})+C{i})"
                                         f"/SUMIFS($C${f0}:$C${l0},$B${f0}:$B${l0},B{i})"))
        ab.cell(row=i, column=10, value=f"=IF(I{i}-C{i}/SUMIFS($C${f0}:$C${l0},$B${f0}:$B${l0},B{i})<0.8,\"A\",IF(I{i}-C{i}/SUMIFS($C${f0}:$C${l0},$B${f0}:$B${l0},B{i})<0.95,\"B\",\"C\"))")
        ab.cell(row=i, column=11, value=f"=COUNTIFS($B${f0}:$B${l0},B{i},$D${f0}:$D${l0},\">\"&D{i})+1")
        ab.cell(row=i, column=12, value=(f"=(SUMIFS($D${f0}:$D${l0},$B${f0}:$B${l0},B{i},$D${f0}:$D${l0},\">\"&D{i})+D{i})"
                                          f"/SUMIFS($D${f0}:$D${l0},$B${f0}:$B${l0},B{i})"))
        ab.cell(row=i, column=13, value=f"=IF(L{i}-D{i}/SUMIFS($D${f0}:$D${l0},$B${f0}:$B${l0},B{i})<0.8,\"A\",IF(L{i}-D{i}/SUMIFS($D${f0}:$D${l0},$B${f0}:$B${l0},B{i})<0.95,\"B\",\"C\"))")
        ab.cell(row=i, column=14, value=f"=J{i}&M{i}")
        ab.cell(row=i, column=15, value=(f"=IF(C{i}=0,\"No sales in window (new or delisted)\",IF(N{i}=\"CC\",\"Range review: delist candidate\","
                                          f"IF(AND(J{i}=\"A\",M{i}=\"C\"),\"Fix margin (price/cost/promo)\","
                                          f"IF(AND(J{i}=\"C\",M{i}=\"A\"),\"Profit niche: protect\",\"-\"))))"))
        for c in (3, 4, 5, 7):
            ab.cell(row=i, column=c).number_format = "#,##0.0"
        for c in (9, 12):
            ab.cell(row=i, column=c).number_format = "0.0%"
    for j in range(1, 16):
        ab.column_dimensions[get_column_letter(j)].width = 14
    ab.column_dimensions["O"].width = 32
    ab.freeze_panes = "A5"

    wb.calculation.fullCalcOnLoad = True
    os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
    wb.save(out)
    print("Saved", out, f"({n - 1} data rows)")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", default="data")
    ap.add_argument("--out", default="category-scorecard.xlsx")
    a = ap.parse_args()
    build(a.data, a.out)
