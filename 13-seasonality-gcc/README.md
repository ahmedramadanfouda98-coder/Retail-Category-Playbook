# 13 · Seasonality Calendar for Saudi Arabia and the GCC | تقويم المواسم في السعودية والخليج

> **ملخص بالعربي:** المواسم في الخليج نوعان: مواسم هجرية تتحرك حوالي 11 يومًا أبكر كل سنة ميلادية (رمضان، عيد الفطر، الحج وعيد الأضحى، رأس السنة الهجرية)، ومواسم ميلادية ثابتة (يوم التأسيس 22 فبراير، اليوم الوطني 23 سبتمبر، العودة للمدارس، الصيف، الجمعة البيضاء، موسم الرياض، الرواتب يوم 27). هذا المجلد يعطيك: التقويم بالتواريخ حتى 2030، أثر كل موسم على كل فئة، دليل رمضان خطوة بخطوة، وطريقة مقارنة "نفس الموسم العام الماضي" بالتقويم الهجري بدل الأسابيع الميلادية، مع كود يبني جدول التقويم.

## Files

| File | What you learn |
|---|---|
| [`01-gcc-retail-calendar.md`](01-gcc-retail-calendar.md) | All events with dates 2025-2030, lead times, planning timeline |
| [`02-category-impact-matrix.md`](02-category-impact-matrix.md) | Effect of each event on each category (grocery, pharmacy, electronics, fashion, DIY, beauty, baby, home) with actions |
| [`03-ramadan-and-eid-playbook.md`](03-ramadan-and-eid-playbook.md) | Phases, daily and hourly shape, range, price/promo, supply, stores, online, post-Eid, worked plan |
| [`04-hijri-aligned-analysis.md`](04-hijri-aligned-analysis.md) | Why Gregorian YoY lies, event calendar table, Python/SQL/Excel for aligned LY, worked example |
| [`practice-questions.md`](practice-questions.md) | Self-test with answers |
| [`code/build_event_calendar.py`](code/build_event_calendar.py) | Daily calendar with Hijri dates, event and event-day keys, Hijri LY mapping |

## Key dates at a glance (Umm al-Qura calendar; official dates can shift by a day after moon sighting)

| Hijri year | 1 Ramadan | Eid al-Fitr | Eid al-Adha |
|---|---|---|---|
| 1446 | 1 Mar 2025 | 30 Mar 2025 | 6 Jun 2025 |
| 1447 | 18 Feb 2026 | 20 Mar 2026 | 27 May 2026 |
| 1448 | 8 Feb 2027 | 9 Mar 2027 | 16 May 2027 |
| 1449 | 28 Jan 2028 | 26 Feb 2028 | 5 May 2028 |
| 1450 | 16 Jan 2029 | 14 Feb 2029 | 24 Apr 2029 |
| 1451 | 5 Jan 2030 | 4 Feb 2030 | 13 Apr 2030 |

Ramadan 1452 starts around 26 December 2030, so Gregorian year 2030 contains two Ramadans. Any "same period last year" logic based on Gregorian years breaks then.
