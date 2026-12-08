# Trade Terms and Net-Net Cost | الشروط التجارية والتكلفة الصافية

> **ملخص بالعربي:** سعر الفاتورة ليس التكلفة الحقيقية. التكلفة الصافية الصافية (Net-Net) = سعر الفاتورة − الخصومات خارج الفاتورة − الحوافز (غير المشروطة والمشروطة) − الرسوم الثابتة موزعة على الوحدات − قيمة أيام الدفع الإضافية. الهامش الأمامي من الفاتورة، والهامش الخلفي من الحوافز والرسوم. قارن الموردين على Net-Net وليس على سعر الفاتورة. انتبه لـ"حافة" شرائح الحوافز التي تشجع على الشراء الزائد في نهاية السنة.

## 1. Types of terms

| Term | How it works | Paid | Typical use |
|---|---|---|---|
| **Invoice (on-invoice) discount** | % off list price on every invoice | Immediately | Base commercial discount |
| **Off-invoice allowance** | % or SAR per unit credited later | Monthly/quarterly credit note | Logistics allowance (DC delivery), new-store support |
| **Unconditional rebate** | % of purchases, no target | Quarterly/annually | Part of the annual deal |
| **Conditional (growth) rebate** | % if a target is reached (tiers) | Year-end | Growth incentive |
| **Promo funding** | Scan (per unit sold on promo), off-invoice on promo stock, or lump sum | Per event | Price promotions ([`../09-promotions/05-promo-roi.md`](../09-promotions/05-promo-roi.md)) |
| **Listing fee** | Fixed SAR per new SKU (per store) | On listing | Covers delisting cost and risk |
| **Display / visibility fees** | Fixed SAR for gondola ends, floor stands, flyer pages | Per period | Trade marketing |
| **Marketing / data / retail media** | Fixed or % for loyalty insights, app banners, sampling | Per campaign | [`../12-marketing-and-trade-marketing/`](../12-marketing-and-trade-marketing/) |
| **Damages / returns allowance** | % to cover damaged goods instead of returning them | Monthly | Avoids return logistics |
| **Bonus goods** | Free units (e.g. 10 + 1) | With delivery | Common in pharmacy and FMCG distributors |
| **Price protection** | Credit on stock held when the supplier cuts price | When price drops | Electronics |
| **Payment terms** | Days to pay | – | [`03-payment-terms.md`](03-payment-terms.md) |

**Front margin** = (net retail price − invoice cost) ÷ net retail price.
**Back margin** = everything earned off-invoice, as % of net retail sales.
**Net-net margin** = front + back.

## 2. Worked example: net-net waterfall (synthetic, case of 12 juice bottles)

Inputs:
- Shelf price 13.80 SAR/bottle incl. VAT, so net retail = 12 × 13.80 ÷ 1.15 = **144.00 SAR per case**.
- List price 120.00 per case; invoice discount 5%.
- Logistics allowance 2% of invoice; unconditional rebate 3%; growth rebate 2% (target achieved).
- Fixed display and marketing fees of 150,000 SAR/yr over 50,000 cases, i.e. 3.00/case.
- 90 payment days vs a 60-day standard; 8% cost of capital.

| Step | SAR per case | Running cost |
|---|---|---|
| List price | 120.00 | 120.00 |
| Invoice discount 5% | −6.00 | **114.00** (invoice cost) |
| Logistics allowance 2% of invoice | −2.28 | 111.72 |
| Unconditional rebate 3% | −3.42 | 108.30 |
| Growth rebate 2% (achieved) | −2.28 | 106.02 |
| Fixed fees ÷ cases | −3.00 | 103.02 |
| Value of 30 extra payment days (114 × 8% × 30/365) | −0.75 | **102.27** (net-net) |

| Margin | Calculation | % |
|---|---|---|
| Front margin | (144 − 114) ÷ 144 | **20.8%** |
| Net-net margin | (144 − 102.27) ÷ 144 | **29.0%** |
| Back margin | 29.0 − 20.8 | **8.2 pts** |

**Reading:**
- 28% of the retailer's total margin on this item (8.2 of 29.0 pts) comes from back margin, which is paid later and partly depends on targets.
- If the growth target is missed, net-net margin drops to 27.4%.
- When comparing with a private label alternative or another brand, compare net-net and the risk on conditional parts.

```python
from purchasing_tools import net_net_cost
steps = net_net_cost(120, invoice_disc=0.05,
                     pct_off_invoice={"Logistics allowance": .02, "Unconditional rebate": .03,
                                      "Growth rebate (achieved)": .02},
                     fixed_fees_per_unit=3.0, payment_days_extra=30, cost_of_capital=0.08)
# last running cost: 102.27
```

Excel: column A steps, column B values, column C `=C1+B2` running cost. Draw it as a waterfall chart (Insert → Waterfall).

## 3. Growth rebate tiers and the cliff

- Last year's purchases: 10.0 M SAR.
- Tiers: growth ≥ 5% earns 1.5%; growth ≥ 10% earns 2.5%. **Retroactive**: the rate applies to all purchases once the tier is reached.

| Purchases | Growth | Rate | Rebate |
|---|---|---|---|
| 10.8 M | +8% | 1.5% | 162,000 |
| 11.0 M | +10% | 2.5% | 275,000 |

The extra 0.2 M of purchases earns 113,000 SAR: a 56.5% return. That invites forward-buying in December (stock that sells in January) to hit the tier.
- The supplier pays the rebate on volume that isn't real growth.
- The retailer carries excess stock and expiry risk.

Better designs:
- **Incremental-only rebate:** the tier rate applies only to purchases above base: at +8%, 0.8 M × 1.5% = 12,000. Smaller, but no cliff.
- **Sell-out based:** measure growth on scanned sales, not purchases.
- **Linear scale:** e.g. 0.25% per growth point between 0% and 10%.

```python
from purchasing_tools import tier_rebate
tiers = [(0.05, 0.015), (0.10, 0.025)]
tier_rebate(10.8e6, 10e6, tiers)               # 162,000
tier_rebate(11.0e6, 10e6, tiers)               # 275,000
tier_rebate(10.8e6, 10e6, tiers, retro=False)  # 12,000 (incremental only)
```

Excel tier lookup: `=Purchases * XLOOKUP(Purchases/Base-1, Tiers[threshold], Tiers[rate], 0, -1)`. The `-1` match mode returns the next smaller threshold.

## 4. Term definitions to write down

Every term needs a written definition, or it becomes a dispute at year-end:
- **Base:** list price, invoice price, or net invoice? Purchases or scanned sales? Including or excluding VAT (always exclude)?
- **Period:** calendar or fiscal year; how new stores and closed stores are treated.
- **Growth:** vs which base; like-for-like or total.
- **Fill rate:** units or lines; per PO or per delivery; what counts as "on time" (date or a time window).
- **Payment:** from invoice date or from goods-receipt date.
- **Settlement:** credit note vs deduction from payments; dispute window (e.g. 60 days).

## 5. Analysis: terms comparison across suppliers (your own data only)

| Supplier | Net sales | Front % | Back % | Net-net % | Conditional share of back | Fill rate | Promo ROI |
|---|---|---|---|---|---|---|---|

Build this from your finance system; never share it with suppliers. Use it to:
- Find suppliers below the category average net-net with no strategic reason.
- Find back margin that depends on targets they'll miss.
- Prepare the asks in [`01-negotiation-preparation.md`](01-negotiation-preparation.md).

SQL pattern (generic tables):

```sql
SELECT s.supplier,
       SUM(s.net_sales)                                         AS net_sales,
       1 - SUM(s.invoice_cost) / SUM(s.net_sales)               AS front_margin,
       SUM(t.off_invoice + t.rebates + t.fees) / SUM(s.net_sales) AS back_margin,
       1 - (SUM(s.invoice_cost) - SUM(t.off_invoice + t.rebates + t.fees)) / SUM(s.net_sales) AS net_net_margin
FROM supplier_sales s
LEFT JOIN supplier_income t USING (supplier, period)
GROUP BY s.supplier
ORDER BY net_net_margin;
```

## 6. Across formats

- **Grocery:** the biggest back-margin pools are promo funding and visibility fees. Track funding per promo event vs break-even funding.
- **Pharmacy:** bonus goods are a big part of terms. Value them at cost: "10 + 2" equals a 16.7% discount on the 12 units received. Agree returns for near-expiry stock.
- **Electronics:** price protection, stock rotation, and marketing development funds (MDF). Model price protection as insurance against the supplier's price cuts during White Friday.
- **Fashion:** mostly FOB/front margin. Terms include markdown money (supplier pays part of clearance) and returns of unsold goods (sale or return).
- **DIY:** volume rebates and logistics allowances (direct-to-store vs DC).

## 7. Common mistakes

1. Comparing suppliers on invoice price.
2. Booking conditional rebates as certain in the category P&L.
3. Losing front-margin price points to buy back margin that doesn't arrive.
4. Fees that don't link to performance (a display fee for a display that wasn't executed).
5. Forgetting to claim: unclaimed rebates and allowances are lost money. Audit quarterly.

## 8. Claude prompt

```
I uploaded my terms per supplier [supplier, list_price basis, invoice_disc,
off_invoice %, unconditional rebate %, conditional rebate tiers, fixed fees
SAR, payment days, annual purchases, net retail sales]. For each supplier
compute the net-net cost waterfall, front, back and net-net margin, the share
of back margin that is conditional, and the rebate at forecast purchases (flag
cliffs where the next tier is within 3% growth). Rank suppliers by net-net
margin vs category average and suggest negotiation targets. Show formulas.
```
