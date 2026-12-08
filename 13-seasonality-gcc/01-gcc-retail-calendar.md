# GCC Retail Calendar | تقويم التجزئة في الخليج

> **ملخص بالعربي:** جدول بكل المواسم المهمة للتجزئة في السعودية والخليج: نوعها (هجري أو ميلادي)، تواريخها حتى 2030، مدة التحضير المطلوبة، وما الذي يتغير في سلوك المتسوق. القاعدة: المواسم الهجرية تتقدم 11 يومًا تقريبًا كل سنة، فخطط بالتاريخ الهجري واربط المقارنة بالعام الماضي على نفس اليوم الهجري. تأكد دائمًا من الإعلانات الرسمية لأن بداية الشهر قد تتغير يومًا حسب رؤية الهلال.

## 1. Moving (Hijri) events

| Event | Hijri date | 2026 | 2027 | 2028 | Shopper behaviour |
|---|---|---|---|---|---|
| Pre-Ramadan stock-up | 3 weeks before 1 Ramadan | 28 Jan - 17 Feb | 18 Jan - 7 Feb | 7 - 27 Jan | Big baskets: rice, oil, flour, sugar, dates, juices, cordials, frozen pastry, cleaning |
| Ramadan | 1-29/30 Ramadan | 18 Feb - 19 Mar | 8 Feb - 8 Mar | 28 Jan - 25 Feb | Shopping shifts to afternoon (before iftar) and late night (after taraweeh); food, beverages, dates up; daytime footfall down |
| Last 10 nights | 21 Ramadan to Eid | ≈ 10 - 19 Mar | ≈ 27 Feb - 8 Mar | ≈ 16 - 25 Feb | Eid shopping: clothes, gifts, sweets, perfumes, home; malls open late |
| Eid al-Fitr | 1-3 Shawwal (holiday often longer) | 20 Mar | 9 Mar | 26 Feb | Gatherings, sweets, chocolates, nuts, gifts, eating out, travel; grocery drops after day 1 |
| Hajj season | 8-13 Dhu al-Hijjah | 25 - 30 May | 14 - 19 May | 3 - 8 May | Makkah/Madinah stores: pilgrims' demand (water, dates, Hajj kits, pharmacy); truck restrictions into Makkah |
| Eid al-Adha | 10 Dhu al-Hijjah | 27 May | 16 May | 5 May | Meat (sacrifice), spices, rice, charcoal and grills, gatherings, travel |
| Islamic New Year | 1 Muharram | 16 Jun | 6 Jun | 25 May | Low retail impact |

Dates from the Umm al-Qura calendar; generate any range with [`code/build_event_calendar.py`](code/build_event_calendar.py).

## 2. Fixed (Gregorian) events, KSA focus

| Event | Date | Shopper behaviour |
|---|---|---|
| Founding Day | 22 Feb | Heritage themes, traditional food and dress, some promotions; can fall inside Ramadan (2026-2028) |
| Salary day | 27th of each month (government; most private sector near month-end) | Stock-up missions in the last week of the month and first days of the next |
| Summer | Jun - Aug | Heat: beverages, ice cream, water, sun care, AC and fans up; families travel abroad, so footfall in some cities drops; weddings season |
| Back to school | Mid/late Aug (check the Ministry of Education calendar each year) | Stationery, bags, uniforms, lunchbox food, laptops and tablets, kids' shoes |
| National Day | 23 Sep | Green-themed products, flags, decorations, sweets, big promotions in electronics, fashion, furniture |
| Riyadh Season and winter tourism | Roughly Oct - Mar | Entertainment-driven footfall in Riyadh; camping and outdoor (Dec-Feb): grills, charcoal, blankets, heaters |
| 11.11 | 11 Nov | Online sales event, mainly electronics, beauty, fashion |
| White Friday | Late Nov (week of the last Friday) | The biggest discount event for electronics, appliances, beauty, fashion; e-commerce peak |
| Year-end / winter | Dec - Feb | Winter clothing, heaters, cold and flu (pharmacy), school mid-year break |

Other GCC national days:
- UAE: 2 Dec.
- Qatar: 18 Dec.
- Bahrain: 16 Dec.
- Kuwait: 25-26 Feb.
- Oman: November (check the official date).

## 3. Planning timeline for a major event (Ramadan example)

| Weeks before | Category team | Supply / suppliers | Marketing / stores |
|---|---|---|---|
| 20-16 | Review last year's event (Hijri-aligned), set targets | Share volume forecast with top suppliers; capacity for imports (dates, rice, juices) | Theme and campaign concept |
| 16-12 | Range: seasonal listings, bundles; promo plan with mechanics and funding | Agree promo funding and volumes; place import orders | Flyer slots, retail media sold to suppliers |
| 12-8 | Lock promo prices and flyer; space plan for seasonal gondolas | Lock cost prices (no increases in the 8 weeks before) | Store layout, Ramadan zone design |
| 8-4 | Final forecast by store cluster; allocation | DC build: stock for weeks 1-3 of Ramadan in the DC | Staff rosters for late-night hours |
| 4-0 | Pre-Ramadan promos live; daily sales tracking | Daily replenishment; supplier OTIF daily for top 50 SKUs | Displays built and audited |
| During | Daily war room: OOS, sell-through, price checks | Reallocation between stores | Last-10-nights Eid push |
| Eid -5 to +7 | Cut fresh orders before Eid; clearance plan | Stop seasonal orders; returns agreements | Eid campaign; post-Eid recovery offers |

Lead times for other events:
- Back to school: 12-16 weeks (imported stationery and bags).
- National Day: 8-12 weeks (themed packaging, printing).
- White Friday: 12-16 weeks (electronics allocations).

## 4. Common mistakes

1. Planning on last year's Gregorian dates.
2. Forgetting that events overlap: Founding Day inside Ramadan, salary week in the last 10 nights, back to school close to National Day.
3. Not cutting orders before Eid (fresh waste) and before the end of the summer peak.
4. Ignoring regional differences: Makkah/Madinah during Hajj and Umrah peaks, Eastern Province vs Riyadh vs Jeddah climates and holidays.
5. Not confirming official dates: the start of Ramadan and Eid is announced after moon sighting.

## 5. Claude prompt

```
Build a 12-month retail calendar for [country, city/region] from [start date]
with Hijri events (pre-Ramadan, Ramadan, last 10 nights, Eid al-Fitr, Hajj,
Eid al-Adha) using Umm al-Qura dates, fixed events (Founding Day, National
Day, back to school, summer, White Friday, 11.11, salary weeks), and for my
categories [list] give expected demand direction, lead time, and the key
action per event. Flag overlaps between events.
```
