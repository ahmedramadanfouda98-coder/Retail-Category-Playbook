# Retail Category Playbook | دليل إدارة الفئات في الريتيل

A practical, open-source playbook for **category management** in retail: concepts explained simply, Excel formulas ready to use, AI prompts, case studies on open datasets, and templates. Built for people working in category management, marketing, buying/purchasing, and inventory.

دليل عملي مفتوح المصدر لإدارة الفئات (Category Management) في الريتيل: شرح مبسط للمفاهيم، معادلات Excel جاهزة، Prompts للذكاء الاصطناعي، دراسات تطبيقية على بيانات مفتوحة، وقوالب. موجّه للشغالين في إدارة الفئات، التسويق، المشتريات، والمخزون.

---

## Why this repo? | ليه المستودع ده؟

**EN:** Most category management content is either too academic or locked in paid courses. This repo turns theory into tools you can apply the same day: a formula, a prompt, a template, a worked example on real open data.

**AR:** أغلب المحتوى عن إدارة الفئات إما أكاديمي زيادة أو محجوز في كورسات مدفوعة. المستودع ده بيحوّل النظري لأدوات تقدر تطبقها في نفس اليوم: معادلة، برومبت، قالب، ومثال محلول على بيانات حقيقية مفتوحة.

---

## Structure | الهيكل

| Folder | What's inside | المحتوى |
|---|---|---|
| [`01-concepts/`](01-concepts/) | Category management core: definition and roles, 8-step process, assortment and SKU rationalization, add/delist decision tree, shelf space and planogram, category review | أساسيات إدارة الفئات: الأدوار، الخطوات الثماني، التشكيلة، شجرة القرار، البلانوجرام، مراجعة الفئة |
| [`02-excel-formulas/`](02-excel-formulas/) | Ready-to-use Excel formulas for category analysis | معادلات Excel جاهزة لتحليل الفئة |
| [`03-ai-prompts/`](03-ai-prompts/) | Prompts and an index of all 18 Claude skills in the repo: upload your file and get a structured analysis | Prompts جاهزة: ارفع ملفك وخد تحليل منظم |
| [`04-case-studies/`](04-case-studies/) | Applied case studies on open retail datasets | دراسات تطبيقية على بيانات ريتيل مفتوحة |
| [`05-templates/`](05-templates/) | Templates: category plan, scorecard, supplier review, promo plan | قوالب: خطة فئة، سكوركارد، عرض للمورد، خطة عروض |
| [`06-cross-functional/`](06-cross-functional/) | Where categories meet marketing, buying and inventory | تقاطع الفئات مع التسويق والمشتريات والمخزون |
| [`07-data-analysis-and-kpis/`](07-data-analysis-and-kpis/) | SKU and category tracking (dashboards, ABC by sales and GP, slow/dead stock, new products), KPI library and KPI tree, labs on open data (basket, RFM, forecasting, promo, elasticity, assortment gaps, store clustering) in Excel/SQL/Python, review workflow, 11 Claude skills, synthetic data generator, Excel scorecard | متابعة المنتجات والفئات، مكتبة المؤشرات، تحليلات عملية بـ Excel وSQL وPython، روتين المراجعة، ومهارات Claude |
| [`08-pricing/`](08-pricing/) | Elasticity, price ladders, KVIs and price image, margin vs volume, competitor monitoring, private label | [📄 حمّل ملخص PDF لمرونة السعر](08-pricing/price-elasticity.pdf)<br>المرونة، سلالم الأسعار، المنتجات الحساسة، الهامش مقابل الحجم، مراقبة المنافسين، العلامة الخاصة |
| [`09-promotions/`](09-promotions/) | Promo calendar, mechanics, baseline and uplift, cannibalization and halo, promo ROI | تقويم العروض، الآليات، خط الأساس، التهام المبيعات، العائد على العرض |
| [`10-inventory/`](10-inventory/) | ABC/XYZ, safety stock and reorder point, service level and newsvendor, stockouts and phantom stock, shrink/waste/expiry, forecasting for replenishment, inventory toolkit and Claude skill | تصنيف ABC/XYZ، مخزون الأمان ونقطة الطلب، مستوى الخدمة، النفاد، الفاقد والصلاحية، التنبؤ للتوريد |
| [`11-purchasing/`](11-purchasing/) | Negotiation preparation, trade terms and net-net cost, payment terms, question bank, supplier scorecard, cost price analysis and landed cost, purchasing toolkit and Claude skills | التحضير للتفاوض، الشروط التجارية والتكلفة الصافية، شروط الدفع، بنك الأسئلة، تقييم الموردين، تحليل التكلفة |
| [`12-marketing-and-trade-marketing/`](12-marketing-and-trade-marketing/) | Shopper marketing, loyalty data and sales decomposition, customer segmentation, retail media and incrementality (iROAS), joint business plans, toolkit and Claude skills | تسويق المتسوق، بيانات الولاء، تقسيم العملاء، الإعلام التجاري وقياس الأثر الإضافي، خطط الأعمال المشتركة |
| [`13-seasonality-gcc/`](13-seasonality-gcc/) | KSA/GCC retail calendar to 2030 (Umm al-Qura dates), event impact by category, Ramadan and Eid playbook, Hijri-aligned LY analysis with calendar builder | تقويم المواسم في السعودية والخليج، أثر كل موسم على الفئات، دليل رمضان والعيد، المقارنة الهجرية |
| [`14-glossary/`](14-glossary/) | Arabic-English glossary of ~190 terms with definitions and links | قاموس عربي-إنجليزي بحوالي 190 مصطلحًا مع التعريف والرابط |

---

## Start here | ابدأ من هنا

| If you are… | Start with |
|---|---|
| New to category management | [`01-concepts/8-step-category-management-process.md`](01-concepts/8-step-category-management-process.md), then [`14-glossary/`](14-glossary/) |
| A category manager preparing a weekly/monthly review | [`07-data-analysis-and-kpis/`](07-data-analysis-and-kpis/) (KPI library, scorecard, workflow) |
| Working on prices or promotions | [`08-pricing/`](08-pricing/), [`09-promotions/`](09-promotions/) |
| A buyer meeting suppliers | [`11-purchasing/01-negotiation-preparation.md`](11-purchasing/01-negotiation-preparation.md) |
| In supply chain / replenishment | [`10-inventory/`](10-inventory/) |
| In marketing or trade marketing | [`12-marketing-and-trade-marketing/`](12-marketing-and-trade-marketing/) |
| Planning Ramadan or another season | [`13-seasonality-gcc/`](13-seasonality-gcc/) |
| Learning data analysis (Excel, SQL, Python) | [`07-data-analysis-and-kpis/code/`](07-data-analysis-and-kpis/code/): generate synthetic data and run every analysis |

Every major file has: an Arabic summary, a concept note with a numeric worked example, Excel formulas, Python/SQL, a Claude prompt, examples across grocery, pharmacy, electronics, fashion and DIY with KSA/GCC context, common mistakes, and practice questions per folder. All numbers are open data or clearly labelled synthetic examples. Currency: SAR; shelf prices include 15% VAT.

---

## How to use it | إزاي تستخدمه

**EN:** Each folder stands alone. Start from what you need today: a formula, a prompt, a template. Everything is free to use and adapt with attribution (MIT license).

**AR:** كل مجلد مستقل بذاته. ابدأ من اللي محتاجه النهارده: معادلة، برومبت، قالب. كل المحتوى متاح للاستخدام والتعديل مع ذكر المصدر (رخصة MIT).

---

## Principles | مبادئ المحتوى

- **Own words only / بفهمنا الخاص:** All explanations are original summaries. No copied course or book content. كل الشروحات ملخصات أصلية، بدون نسخ من كورسات أو كتب.
- **Open data only / بيانات مفتوحة فقط:** All examples use public datasets. No employer or confidential data. كل الأمثلة على بيانات عامة، بدون أي بيانات شركات.
- **Practical over theoretical / عملي مش نظري:** Every concept comes with a tool or an application. كل مفهوم معاه أداة أو تطبيق.

## Roadmap | خطة النمو

Done: pricing, promotions, category core, KPIs and data analysis, inventory, purchasing, marketing, seasonality, glossary. Next: more open-data case studies (Instacart range gaps, Rossmann promo effectiveness end-to-end), a Power BI template, and translated Arabic versions of the most used files. Contributions welcome via issues and pull requests.

تم: التسعير، العروض، أساسيات الفئة، المؤشرات وتحليل البيانات، المخزون، المشتريات، التسويق، المواسم، والقاموس. القادم: دراسات حالة إضافية على بيانات مفتوحة، قالب Power BI، ونسخ عربية كاملة لأكثر الملفات استخدامًا.

## License | الرخصة

MIT. Use it, adapt it, build on it. Attribution appreciated.

رخصة MIT: استخدم وعدّل وابني عليه، مع تقدير لذكر المصدر.
