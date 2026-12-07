# 5 Starter Prompts for Category & Pricing Analysis

Each prompt assumes you upload a sales/pricing file first, then paste the prompt.

---

## Prompt 1 - Category health scan

```
You are a senior category manager. I uploaded a sales file with columns
[LIST YOUR COLUMNS]. Give me:
1. The top 5 SKUs by sales and by margin, flagging any SKU high in sales
   but weak in margin.
2. The bottom 10 SKUs with a keep / fix / delist recommendation and one
   line of reasoning each.
3. Three findings I would not see by just sorting the columns, each with
   a recommended action.
Keep the answer under 400 words, tables where they help.
```

## Prompt 2 - Pricing review by SKU role

```
Act as a retail pricing analyst. From my pricing file, classify each SKU
into a role (Destination, Routine, Occasional, Convenience) using its
sales volume, margin and price gap vs. competitor. Then flag every SKU
whose price index does not fit its role (e.g. Convenience priced below
parity). Output a table: SKU, role, current index, suggested index band,
reason.
```

## Prompt 3 - Promo effectiveness read

```
I uploaded weekly unit sales with promo flags. For each promotion:
1. Estimate baseline units from non-promo weeks.
2. Compute uplift % and incremental units.
3. Given the discount depth and margin in the file, estimate whether the
   promo was margin-positive.
End with a summary of which promo mechanics worked and which destroyed
value.
```

## Prompt 4 - Assortment rationalization

```
You are helping me cut a category tail. From the uploaded file, run an
ABC analysis (A=80% of sales, B=next 15%, C=tail). For the C items,
recommend delist / keep / merge based on margin, uniqueness of flavor or
size, and basket attachment you can infer from the data. List your
assumptions explicitly.
```

## Prompt 5 - Category plan one-pager

```
Act as my category management co-pilot. Using the uploaded sales and
margin file for [CATEGORY], draft a one-page category plan: category
role, current performance vs. last period, top 3 opportunities, top 3
risks, and a 90-day action list. Write it so I can paste it straight
into a management update.
```

---

**AR - ملاحظة:** جرّب البرومبت الأول على بيانات مفتوحة من مجلد `04-case-studies` قبل ما تستخدمه على شغلك. وعدّل أسماء الأعمدة والفئة حسب ملفك.
