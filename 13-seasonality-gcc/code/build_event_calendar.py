"""Build a daily retail event calendar for KSA/GCC with Hijri dates and event-day keys,
so last year can be compared on the same event day (Hijri-aligned LY).

Output columns: date, weekday, iso_year, iso_week, hijri_year, hijri_month, hijri_day, event,
event_day, event_hijri_year, fixed_event (founding/national day), salary_week (KSA government salary on the 27th Gregorian).

Uses the `hijridate` package (Umm al-Qura calendar) if installed: pip install hijridate.
Without it, falls back to the embedded table below (1446-1451 AH). Official announcements
based on moon sighting can differ by a day: update the table if they do.

    python build_event_calendar.py --start 2025-01-01 --end 2027-12-31 --out event_calendar.csv
"""
from __future__ import annotations
import argparse
from datetime import date, timedelta
import pandas as pd

# Umm al-Qura dates (Gregorian) for key Hijri events
FALLBACK = {
    # hijri_year: (1 Ramadan, 1 Shawwal = Eid al-Fitr, 10 Dhu al-Hijjah = Eid al-Adha, 1 Muharram next year)
    1446: ("2025-03-01", "2025-03-30", "2025-06-06", "2025-06-26"),
    1447: ("2026-02-18", "2026-03-20", "2026-05-27", "2026-06-16"),
    1448: ("2027-02-08", "2027-03-09", "2027-05-16", "2027-06-06"),
    1449: ("2028-01-28", "2028-02-26", "2028-05-05", "2028-05-25"),
    1450: ("2029-01-16", "2029-02-14", "2029-04-24", "2029-05-14"),
    1451: ("2030-01-05", "2030-02-04", "2030-04-13", "2030-05-03"),
}

FIXED = {  # (month, day): event (KSA unless stated)
    (2, 22): "founding_day",
    (9, 23): "national_day",
}


def hijri_events(years):
    try:
        from hijridate import Hijri
        out = {}
        for hy in years:
            out[hy] = tuple(str(x) for x in (Hijri(hy, 9, 1).to_gregorian(), Hijri(hy, 10, 1).to_gregorian(),
                                             Hijri(hy, 12, 10).to_gregorian(), Hijri(hy + 1, 1, 1).to_gregorian()))
        return out
    except ImportError:
        return {hy: FALLBACK[hy] for hy in years if hy in FALLBACK}


def to_hijri(d: date):
    try:
        from hijridate import Gregorian
        h = Gregorian(d.year, d.month, d.day).to_hijri()
        return h.year, h.month, h.day
    except ImportError:
        return None, None, None


def build(start: str, end: str) -> pd.DataFrame:
    days = pd.date_range(start, end, freq="D")
    df = pd.DataFrame({"date": days})
    df["weekday"] = df.date.dt.day_name()
    iso = df.date.dt.isocalendar()
    df["iso_year"], df["iso_week"] = iso.year.astype(int), iso.week.astype(int)
    h = df.date.dt.date.apply(to_hijri)
    df["hijri_year"] = [x[0] for x in h]
    df["hijri_month"] = [x[1] for x in h]
    df["hijri_day"] = [x[2] for x in h]
    df["event"] = "normal"
    df["event_day"] = 0
    df["event_hijri_year"] = 0
    df["fixed_event"] = ""

    def mark(first: date, n_days: int, name: str, hy: int):
        for i in range(n_days):
            d = pd.Timestamp(first + timedelta(days=i))
            m = df.date == d
            if m.any() and df.loc[m, "event"].iloc[0] == "normal":
                df.loc[m, ["event", "event_day", "event_hijri_year"]] = [name, i + 1, hy]

    hy0 = 1446 if pd.Timestamp(start).year <= 2025 else 1447 + (pd.Timestamp(start).year - 2026)
    for hy, (ram, fitr, adha, newyear) in hijri_events(range(hy0 - 1, hy0 + 8)).items():
        ram, fitr, adha = (date.fromisoformat(x) for x in (ram, fitr, adha))
        mark(fitr, 4, "eid_al_fitr", hy)
        mark(adha, 4, "eid_al_adha", hy)
        mark(adha - timedelta(days=2), 2, "hajj_days", hy)
        ram_len = (fitr - ram).days                     # 29 or 30
        # last 10 nights numbered 1..10 counting forward to Eid, so years with 29- and
        # 30-day Ramadan align on "days before Eid"
        mark(fitr - timedelta(days=10), 10, "ramadan_last10", hy)
        mark(ram, ram_len - 10, "ramadan", hy)
        mark(ram - timedelta(days=21), 21, "pre_ramadan", hy)
        mark(fitr + timedelta(days=4), 7, "post_eid", hy)
    # Gregorian fixed days kept in their own column: they can fall inside Ramadan
    for y in range(pd.Timestamp(start).year, pd.Timestamp(end).year + 1):
        for (mth, dy), name in FIXED.items():
            df.loc[df.date == pd.Timestamp(date(y, mth, dy)), "fixed_event"] = name
    df["salary_week"] = df.date.dt.day.between(25, 31) | (df.date.dt.day <= 2)
    df["date"] = df.date.dt.date
    return df


def hijri_ly_map(cal: pd.DataFrame) -> pd.DataFrame:
    """For each event day this year, find the same event day last Hijri year."""
    ev = cal[cal.event != "normal"].copy()
    ty = ev.rename(columns={"date": "date_ty"})
    ly = ev[["event", "event_day", "event_hijri_year", "date"]].rename(columns={"date": "date_ly"})
    ly["event_hijri_year"] += 1
    return ty.merge(ly, on=["event", "event_day", "event_hijri_year"], how="left")[
        ["event", "event_hijri_year", "event_day", "date_ty", "date_ly"]]


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--start", default="2025-01-01")
    ap.add_argument("--end", default="2027-12-31")
    ap.add_argument("--out", default="event_calendar.csv")
    a = ap.parse_args()
    cal = build(a.start, a.end)
    cal.to_csv(a.out, index=False)
    print(cal[cal.event != "normal"].groupby(["event_hijri_year", "event"]).date.agg(["min", "max", "count"]))
    print(cal[cal.fixed_event != ""][["date", "fixed_event", "event"]])
