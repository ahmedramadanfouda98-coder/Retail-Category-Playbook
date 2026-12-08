# 03 - AI Prompts | برومبتات الذكاء الاصطناعي

**EN:** Prompts designed for category and pricing analysis. Upload your sales or pricing file to Claude (or any capable assistant), paste the prompt, and get a structured analysis. All prompts are in English because models follow analytical instructions most reliably in English; adapt freely.

**AR:** برومبتات جاهزة لتحليل الفئات والتسعير. ارفع ملف المبيعات أو الأسعار على Claude (أو أي مساعد ذكي)، الصق البرومبت، وخد تحليل منظم. البرومبتات بالإنجليزي لأن النماذج بتنفذ التعليمات التحليلية أدق بيها؛ عدّلها براحتك.

## Contents | المحتوى

| File | What it holds | المحتوى |
|---|---|---|
| `category-analysis-prompts.md` | 5 starter prompts for category and pricing work | 5 برومبتات جاهزة لتحليل الفئة والتسعير |

## Tips | نصايح

- **EN:** Give the model your column names first. Better input, better output.
- **AR:** عرّف الموديل بأسماء أعمدتك الأول. مدخلات أوضح = مخرجات أحسن.
- **EN:** Ask for the "so what" explicitly, or you get description instead of analysis.
- **AR:** اطلب الاستنتاج العملي صراحة، وإلا هتاخد وصف مش تحليل.

## All Claude skills in this repo | كل مهارات Claude في المستودع

Each skill is a `SKILL.md` with inputs, steps, output format, rules and a paste-ready prompt. Install as a Claude skill or paste the prompt with your file. Test on the synthetic or open datasets first.

| Skill | Folder |
|---|---|
| KPI scorecard, ABC and slow movers, new product review, basket analysis, RFM, forecasting, promo effectiveness, price elasticity, assortment gaps, store clustering, category review pack | [`07-data-analysis-and-kpis/skills/`](../07-data-analysis-and-kpis/skills/) |
| Inventory health check | [`10-inventory/skills/`](../10-inventory/skills/) |
| Negotiation prep, supplier scorecard, cost increase review | [`11-purchasing/skills/`](../11-purchasing/skills/) |
| Loyalty insights, retail media measurement, JBP builder | [`12-marketing-and-trade-marketing/skills/`](../12-marketing-and-trade-marketing/skills/) |

Most topic files in folders 01 and 07-13 also end with a ready "Claude prompt" for that analysis.
