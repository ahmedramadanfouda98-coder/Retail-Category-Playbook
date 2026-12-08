# Payment Terms and Working Capital | شروط الدفع ورأس المال العامل

> **ملخص بالعربي:** كل يوم إضافي في شروط الدفع له قيمة نقدية: قيمة الأيام = المشتريات السنوية بالتكلفة × عدد الأيام ÷ 365 × تكلفة رأس المال. خصم الدفع المبكر (مثل 2% إذا دفعت خلال 10 أيام بدل 60) يعادل عائدًا سنويًا ≈ 14.9%، فإذا كانت تكلفة التمويل لديك أقل فخذ الخصم. دورة التحويل النقدي = أيام المخزون + أيام التحصيل − أيام الدفع. في التجزئة قد تكون سالبة، أي أن الموردين يمولون المخزون. لا تضغط على الموردين الصغار بشروط طويلة جدًا. التمويل عبر سلسلة التوريد حل يكسب منه الطرفان.

## 1. Formulas

```
Days payable outstanding (DPO) = Accounts payable ÷ COGS × 365
Days inventory outstanding (DIO) = Inventory at cost ÷ COGS × 365
Cash conversion cycle (CCC) = DIO + DSO − DPO          (DSO ≈ 0 for cash/card retail)
Cash released by +N payment days = Annual purchases at cost × N ÷ 365
Annual value = Cash released × cost of capital
Early-payment discount rate = d ÷ (1 − d) × 365 ÷ (net days − discount days)
```

Cost of capital: use the rate finance gives you (borrowing rate or WACC), often 6-10% in GCC retail. State the rate you use.

## 2. Worked examples (synthetic)

**A. Value of extra days.**
- Annual purchases from a supplier: 12 M SAR at cost. Terms move from 60 to 90 days.
- Cash released once = 12,000,000 × 30 ÷ 365 = **986,301 SAR**.
- At 8% that is worth **78,904 SAR/yr**, about 0.66% of purchases.
- So 30 days ≈ 0.66 pts of invoice discount. Use this exchange rate in negotiations: "30 more days or 0.66% more discount".

**B. Early-payment discount.**

| Terms | Annual equivalent rate | Take it if your cost of capital is below |
|---|---|---|
| 2/10 net 60 | 0.02 ÷ 0.98 × 365 ÷ 50 = **14.9%** | 14.9% |
| 1/10 net 45 | 0.01 ÷ 0.99 × 365 ÷ 35 = **10.5%** | 10.5% |
| 0.5/15 net 30 | 0.005 ÷ 0.995 × 365 ÷ 15 = **12.2%** | 12.2% |

At 8% cost of capital, take all three. Paying late *and* taking the discount is a breach. Agree it in writing.

**C. Cash conversion cycle by category.**

| Category | DIO | DPO | CCC | Meaning |
|---|---|---|---|---|
| Dairy | 12 | 45 | **−33** | Suppliers fund stock and more |
| Ambient grocery | 40 | 60 | −20 | Suppliers fund stock |
| Electronics | 75 | 60 | **+15** | Retailer funds 15 days |
| Fashion | 120 | 90 | +30 | Retailer funds 30 days |

For electronics with COGS of 36.5 M/yr (100,000 per day), CCC +15 ties up 1.5 M SAR. Each day of DIO cut (faster turn) or DPO gained frees 100,000 SAR.

```python
from purchasing_tools import value_of_terms, early_payment_rate, cash_conversion_cycle
value_of_terms(12e6, 30, 0.08)          # (986,301 cash, 78,904 per year)
early_payment_rate(0.02, 10, 60)        # 0.149
cash_conversion_cycle(dio=75, dso=0, dpo=60)  # 15
```

Excel:

```
Cash released     =Purchases*Days/365
Annual value      =Purchases*Days/365*CoC
Discount rate     =d/(1-d)*365/(NetDays-DiscDays)
```

## 3. Supply chain finance (reverse factoring)

The retailer's bank pays approved invoices early, charging a rate based on the retailer's credit; the retailer pays the bank at maturity.

Example: a 1,000,000 SAR invoice on 90-day terms, with the supplier paid on day 10.
- Bank rate 6%: supplier cost = 1,000,000 × 6% × 80/365 = **13,151 SAR** (1.32%).
- The supplier's own borrowing at 10% would cost 2.19%.
- The supplier saves; the retailer keeps 90 days. Both win if the programme's admin cost is low.

Use SCF when you ask for longer terms from mid-size suppliers. Check the accounting treatment with finance, because it can be reclassified as debt.

## 4. Fairness and risk

- Very long terms on small local suppliers (farmers, SMEs, start-up brands) can push them out or raise their prices. Many retailers keep shorter terms (e.g. 15-30 days) for SMEs and use SCF for others.
- Payment delays beyond terms damage supply priority in shortages (Ramadan, supply crises): suppliers allocate scarce stock to customers who pay on time.
- Track "invoices paid late" and "deductions disputed" as part of your own scorecard with suppliers.

## 5. Across formats

- **Grocery:** fast turn + 45-90 days terms gives negative CCC. That cash funds store openings, so finance watches DPO closely.
- **Pharmacy:** distributors often offer bonus goods instead of days. Compare: "10 + 1" (9.1% off) vs 30 more days (≈ 0.66%): the bonus is worth far more if the goods sell before expiry.
- **Electronics:** short supplier terms from brand distributors (30-60 days) with slow turn. Negotiate price protection and stock rotation as well as days.
- **Fashion:** imports paid by letter of credit or deposit at order. CCC is long; markdowns on unsold stock add to the cost of capital.
- **DIY:** consignment for slow-moving long tail. The supplier owns the stock until it is sold, so DIO for the retailer is effectively zero.

## 6. Common mistakes

1. Asking for days without knowing their value, then giving away discount worth more.
2. Measuring DPO from goods receipt in one place and from invoice date in another.
3. Ignoring early-payment discounts worth 10-15% a year.
4. Treating SCF as free (bank fees, accounting reclassification).
5. Long terms on fresh suppliers with weekly deliveries, which squeezes their cash and raises quality risk.

## 7. Claude prompt

```
I uploaded supplier payment data [supplier, annual purchases at cost, current
days, proposed days, early-payment discount terms if any] and our cost of
capital [x%]. Compute cash released and annual value for each proposal, the
annualized rate of each early-payment discount and whether to take it, and the
equivalent invoice-discount points per 30 days. Add our category DIO, DPO and
CCC [data] and show where cash is tied up. Recommend asks per supplier,
keeping SME suppliers at <= 30 days.
```
