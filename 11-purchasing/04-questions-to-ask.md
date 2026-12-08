# Questions to Ask Suppliers | بنك الأسئلة لاجتماعات الموردين

> **ملخص بالعربي:** الأسئلة الجيدة تكشف وضع المورد ومرونته قبل أن تقدم أي تنازل. هذه قائمة مقسمة حسب الموضوع: الأداء والسوق، التسعير والتكلفة، الشروط، الخدمة والتوريد، العروض والتسويق، الابتكار والمنتجات الجديدة، والعلاقة. بعد كل سؤال: ماذا تبحث عنه في الإجابة. وفي الأخير أسئلة سيطرحها عليك المورد، فحضّر إجاباتك.

Use open questions ("how", "what", "why"), then stay silent. Write down the answers: they become commitments in the meeting summary.

## 1. Market and performance

| Question | What you're looking for |
|---|---|
| How is your brand growing in KSA overall, by channel (hypermarkets, supermarkets, pharmacy, e-commerce)? | Whether they grow faster elsewhere: evidence for your ask |
| Which retailers or channels are growing fastest for you, and why? | Where they invest; what others get (they won't share terms; listen for mechanics) |
| What are your top 3 priorities for this category next year? | Areas where your give is worth most to them |
| Which of your SKUs do you see as core vs tail in our stores? | Delisting room; their view vs your data |
| What share of your sales with us is on promotion, and how do you feel about that? | Openness to fewer, better promos |

## 2. Cost and price

| Question | What you're looking for |
|---|---|
| What is the cost breakdown behind this price increase (raw material, packaging, freight, labour, FX)? | Data to compute the justified increase ([`06-cost-price-analysis.md`](06-cost-price-analysis.md)) |
| Which index or contract price do you use for the raw material, and over what period? | Timing; whether the index has already come down |
| When did you buy the raw materials in your current stock? | Increase should apply only to new-cost stock |
| If the index falls, when and how will prices come down? | Symmetric clause |
| What have you done internally to absorb part of the increase? | Shared burden |
| Is the increase the same for all customers in the GCC? (Don't ask for others' terms; ask about the policy.) | Fair treatment |

## 3. Terms

| Question | What you're looking for |
|---|---|
| What flexibility does your local team have vs the regional/global terms structure? | Who decides; whether you need a higher-level meeting |
| What would make an additional 1% possible for you? | Their price of a concession (space, growth, listings) |
| Which of your terms do you see as performance-based, and how do you measure performance? | Opportunity to link fees to results |
| Do you prefer days or discount? | Their cost of capital: pick what's cheaper for them and valuable for you |

## 4. Service and supply

| Question | What you're looking for |
|---|---|
| What was your fill rate to us by units last quarter, and what were the top 3 reasons for shorts? | Root causes; whether they measure it the same way |
| What is your production/import capacity for Ramadan and how do you allocate in shortage? | Your priority vs other retailers |
| What lead time can you commit to, and with what reliability? | σL input for safety stock |
| Can you deliver direct to store / to DC / more often? | Logistics allowance; fresher stock |
| What minimum remaining shelf life do you guarantee at delivery? | Receiving rule ([`../10-inventory/05-shrink-waste-and-expiry.md`](../10-inventory/05-shrink-waste-and-expiry.md)) |
| Can you share stock levels and production plans (VMI, CPFR)? | Collaboration level |

## 5. Promotions and marketing

| Question | What you're looking for |
|---|---|
| Which promotions with us worked best last year by your measure? | Compare with your NIGP/ROI |
| Would you fund promotions to break-even for us if we choose the mechanics and timing together? | Move to joint plans ([`../09-promotions/05-promo-roi.md`](../09-promotions/05-promo-roi.md)) |
| What is your marketing plan (TV, digital, influencers) for the next 6 months, and how can we link in-store activation? | Shopper marketing alignment |
| Would you invest in retail media or loyalty campaigns if we can show incremental sales? | Retail media budget ([`../12-marketing-and-trade-marketing/`](../12-marketing-and-trade-marketing/)) |

## 6. Innovation and range

| Question | What you're looking for |
|---|---|
| What launches are planned, with what support (media, sampling, price)? | Listing decisions; fees |
| Which proof do you have that the new item adds buyers to the category rather than switching from your own range? | Incrementality |
| Which of your SKUs would you delist to make room? | Space-neutral listings |
| Can we have exclusivity or first-to-market for a period? | Differentiation vs competitors |

## 7. Relationship

| Question | What you're looking for |
|---|---|
| What do we do that makes working with us harder than with others? | Process problems on your side (late payments, deductions) |
| How do you rate us on forecasting, payment and execution? | Your own improvement list |
| Who should be in the next quarterly review from your side? | Access to decision makers |

## 8. Questions suppliers will ask you (prepare answers)

| Their question | Prepare |
|---|---|
| Why is our share with you lower than in the market? | OSA, space share vs sales share, pricing, promo data (your view of the causes) |
| Why were these SKUs delisted? | ABC data, exclusive buyer share, transferable demand |
| Can we get more space / gondola ends? | Space-to-sales ratio, GP per sqm vs category, what you want in return |
| Can you share sell-out and loyalty data? | Data policy, paid insights package, anonymized only |
| Why are payments late or deductions taken? | Check AP and deduction disputes before the meeting |

## Claude prompt

```
I'm meeting supplier [name, category] next week. Here is my fact base [paste].
Pick the 12 most useful questions from this bank for my objectives [list],
adapt the wording to their situation, add what to listen for in each answer,
and add 5 tough questions they may ask me with suggested answers based on my
data. No other suppliers' confidential information.
```
