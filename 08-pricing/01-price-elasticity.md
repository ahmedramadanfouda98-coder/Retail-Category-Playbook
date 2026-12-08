# Price Elasticity | مرونة السعر

> **ملخص بالعربي:** خصم 10% على الأرز زوّد المبيعات 25%… وخسّر المحل 37.5% من الربح. السبب إن المحل ما حسبش الـ Break-even قبل الخصم: كان محتاج يبيع الضعف عشان ما يخسرش. الصفحة دي بتشرح الـ Price Elasticity (لما السعر يتغير 1%، الكمية بتتغير كام %)، وبعدين مثال الأرز بالأرقام قبل وبعد، وبعدين الـ Break-even، وبعدين أمتى الخصم يستاهل رغم إن الربح بينزل: دعم المورد، المنتجات المكمّلة، الـ Cannibalization، والتخزين. والحكم الصح دايمًا على ربح الفئة كلها قبل العرض وأثناءه وبعده، مش على المنتج لوحده.

> **Hypothetical numbers.** Every number on this page is invented for teaching. No real retailer, supplier or customer data.

**On this page:** [1. The question](#1-the-question-more-units-less-profit) · [2. What is price elasticity?](#2-what-is-price-elasticity) · [3. The rice example](#3-the-rice-example) · [4. Break-even](#4-break-even) · [5. When is a discount still worth it?](#5-when-is-a-discount-still-worth-it) · [6. More formulas](#6-more-formulas) · [7. More worked examples](#7-more-worked-examples) · [8. Excel templates](#8-excel-templates) · [9. Python script](#9-python-script-promo-check) · [10. Monday in the store](#10-monday-in-the-store) · [11. Common mistakes](#11-common-mistakes) · [12. Memory cues](#12-memory-cues) · [13. Estimating from history](#13-estimating-elasticity-from-history-the-right-way) · [14. Dunnhumby case](#14-open-data-case-study-elasticity-on-dunnhumby) · [15. Claude prompt](#15-claude-ready-prompt) · [16. Mini quiz](#16-mini-quiz) · [Sources](#sources-links-only)

---

## 1. The question: more units, less profit?

**AR:**
خصم 10% على الأرز زوّد المبيعات 25%… وخسّر المحل 37.5% من الربح. إزاي ده يحصل؟
لو شغال في المشتريات (Procurement)، أو التسعير (Pricing)، أو إدارة الفئات (Category Management)، الصفحة دي ليك.
السبب إن المحل ما حسبش الـ Break-even قبل الخصم: كان محتاج يبيع 100% زيادة (يعني الضعف) عشان ما يخسرش، وباع 25% بس.
هنشرح ده خطوة بخطوة، وكمان الـ Price Elasticity اللي بتخليك تعرف ده من قبل ما تخصم.

**EN:**
A 10% discount on rice lifted units by 25%… and cut the store's gross profit by 37.5%. How?
If you work in procurement, pricing or category management, this page is for you.
The store never calculated the break-even before the discount: it needed +100% units (double) just to stand still, and it got +25%.
We go through it step by step, plus price elasticity, the number that tells you this before you discount.

---

## 2. What is price elasticity?

**AR:**
فيه منتجات لو سعرها زاد شوية، الناس تسيبها وتروح لغيرها، ومنتجات لا.
الـ Price Elasticity (E) هي الرقم اللي بيقيس الحساسية دي: لما السعر يتغير 1%، الكمية المباعة بتتغير كام %.

**EN:**
Some products lose shoppers the moment the price goes up a little. Others don't.
Price elasticity (E) is the number that measures that sensitivity: when price changes 1%, by how many % do units sold change?

**Formula**

`E = % change in units ÷ % change in price`

**Example | مثال**

- **AR:** السعر زاد 10% والكمية المباعة قلّت 4%. `E = -4 ÷ 10 = -0.4`. يعني كل 1% زيادة في السعر، المبيعات بتقل 0.4% بس.
- **EN:** Price up 10%, units down 4%. `E = -4 ÷ 10 = -0.4`. Every 1% price increase cuts units by only 0.4%.

**How to read it | إزاي تقرا الرقم**

- **AR:** الرقم غالبًا بالسالب (السعر يزيد، الكمية تقل)، فبنبص عليه من غير السالب ونقارنه بـ 1.
- **EN:** E is almost always negative (price up, units down), so we drop the minus sign and compare it with 1.

| \|E\| | Name | AR | Meaning | 10% price cut gives | Revenue after the cut |
|---|---|---|---|---|---|
| Below 1 | Inelastic | الناس مش حساسة للسعر | Shoppers barely react | Less than +10% units | Falls |
| About 1 | Unit elastic | | Units move as much as price | About +10% units | About unchanged |
| Above 1 | Elastic | الناس حساسة جدًا للسعر | Shoppers react strongly | More than +10% units | Rises; **profit depends on margin** |

### Regular price vs promo: two different numbers | السعر العادي غير العرض

- **AR:** لو نزّلت سعر الأرز ريال واحد بهدوء وعلى طول، ناس قليلة هتاخد بالها. لو حطيت عليه يافطة حمرا "عرض" لمدة أسبوع، الناس هتجري عليه وكتير منهم هيشتري ويخزّن لشهر. نفس المنتج ليه رقمين: E للسعر العادي، و E للعرض.
- **EN:** Cut rice by 1 SAR quietly and for good: few shoppers notice. Put a red "OFFER" tag on it for one week: shoppers rush, and many stock up for the month. Same product, two numbers: a **regular** E and a **promo** E. Never use the promo E to set regular prices.

### Why it matters | ليه ده مهم

- **AR:** الـ E بتقولك الكمية هتزيد قد إيه. بس الكمية لوحدها مش كفاية: لازم تعرف الزيادة دي تغطي اللي هتخسره في كل كيس ولا لأ. ده اللي هنشوفه في مثال الأرز.
- **EN:** E tells you how many extra units to expect. Units alone are not enough: you must know if they cover what you lose on every unit. That is the rice example.

---

## 3. The rice example

> Hypothetical example. Basmati rice 5 kg, one store, one week.

### First, three terms | الأول، تلات مصطلحات

| Term | AR | EN |
|---|---|---|
| Promo | خصم مؤقت على منتج عشان تزوّد مبيعاته | A temporary discount on a product to grow its sales |
| Margin | اللي بتكسبه في الكيس الواحد = السعر - التكلفة | What you earn on one unit = price - cost |
| Gross Profit (GP) | الربح الإجمالي = الـ Margin × عدد الأكياس | Margin × units sold |

### The numbers | الأرقام

**AR:**
كيس الأرز سعره 40 ريال وتكلفته 32 ريال. يعني الـ Margin 8 ريال.
نزّلناه لـ 36 ريال، خصم 10%. فالـ Margin بقى 4 ريال، يعني نص الربح في الكيس راح.
المبيعات زادت من 1,000 لـ 1,250 كيس في الأسبوع، يعني +25% بس.

**EN:**
A bag of rice sells for 40 SAR and costs 32 SAR. Margin = 8 SAR.
Promo price 36 SAR, a 10% discount. Margin falls to 4 SAR: half the profit per bag is gone.
Units go from 1,000 to 1,250 a week: only +25%.

| | Before | During the promo | Change |
|---|---|---|---|
| Price | 40 SAR | 36 SAR | -10% |
| Cost | 32 SAR | 32 SAR | 0 |
| Margin per bag | 8 SAR | 4 SAR | **-50%** |
| Margin % of price | 20.0% | 11.1% | -8.9 pts |
| Units per week | 1,000 | 1,250 | +25% |
| Revenue per week | 40,000 SAR | 45,000 SAR | +12.5% |
| **Gross profit per week** | **8,000 SAR** | **5,000 SAR** | **-37.5%** |

### Step 1: elasticity | الخطوة 1: الـ E

`E = +25% ÷ -10% = -2.5`

- **AR:** الـ E هنا -2.5، أكبر من 1 بكتير، يعني المنتج حساس جدًا للسعر. ومع ذلك خسرنا.
- **EN:** |E| = 2.5, far above 1: a very price-sensitive product. And we still lost money.

### Step 2: gross profit | الخطوة 2: الربح الإجمالي

- Before: `8 × 1,000 = 8,000 SAR`
- During: `4 × 1,250 = 5,000 SAR`
- Change: `5,000 ÷ 8,000 - 1 = -37.5%`

**AR:** يعني بعت أكتر وكسبت أقل. حتى الإيراد زاد 12.5%، بس الربح نزل. إن الناس تشتري أكتر لما السعر ينزل مش كفاية، لازم الزيادة تكون أكبر من اللي بتخسره في كل كيس.

**EN:** You sold more and earned less. Even revenue rose 12.5%, but gross profit fell. Shoppers buying more is not enough: the extra units must outweigh what you lose on every bag.

### And that is before two hidden costs | ولسه ما حسبناش حاجتين

- **Cannibalization | الـ Cannibalization:**
  - AR: ناس اتحولت من أنواع الأرز التانية عندك للنوع اللي عليه الـ Promo. دي مش مبيعات جديدة، دي مبيعات اتنقلت من رف لرف.
  - EN: Shoppers switched from your other rice brands to the promoted one. Those are not new sales; they moved from one shelf to another.
- **Stockpiling / pull-forward | التخزين:**
  - AR: ناس اشترت وخزّنت، فمبيعات الأسبوعين اللي جايين هتقل.
  - EN: Shoppers bought ahead and stored it, so sales in the next two weeks drop.

Both make the real picture worse than -37.5%. Section 5 puts numbers on them.

---

## 4. Break-even

### Definition | التعريف

- **AR:** الـ Break-even هو نسبة الزيادة في المبيعات اللي محتاجها عشان الربح يفضل زي ما هو، من غير مكسب ولا خسارة.
- **EN:** Break-even uplift is the % increase in units you need so that gross profit stays exactly the same: no gain, no loss.

### Formula | المعادلة

`Break-even uplift = discount ÷ (old margin - discount)`

All in SAR per unit. `old margin - discount` is simply the new margin.

**Rice:** `4 ÷ (8 - 4) = 4 ÷ 4 = 100%`

- **AR:** يعني كان لازم تبيع الضعف (2,000 كيس) عشان الربح يفضل 8,000 ريال. والعرض جاب 25% بس.
- **EN:** You needed double the units (2,000 bags) to keep 8,000 SAR gross profit. The promo delivered +25%.

### Where the formula comes from | المعادلة جاية منين

Keep gross profit equal: `new units × new margin = old units × old margin`

`new units ÷ old units = old margin ÷ new margin = 8 ÷ 4 = 2` → **+100%**.
Units needed = `8,000 ÷ 4 = 2,000` bags.

### Same formula in % | نفس المعادلة بالنسب

If you prefer percentages of the price: `d ÷ (m - d)`, where `d` = discount % and `m` = margin % before the discount.
Rice: `d = 4 ÷ 40 = 10%`, `m = 8 ÷ 40 = 20%` → `10% ÷ (20% - 10%) = 100%`. Same answer.
The ready-made table for any margin and discount is in [`04-margin-vs-volume.md`](04-margin-vs-volume.md) (20% margin, 10% cut → 100%).

> **Price basis:** price, cost and discount must be on the same basis. If your shelf prices include VAT (15% in KSA), divide by 1.15 first and use cost ex VAT. See the VAT note in [`README.md`](README.md).

### Compare it with what elasticity predicts | قارنها باللي الـ E متوقعاه

`Expected uplift ≈ |E| × discount %`

Rice: `2.5 × 10% = 25%` expected vs `100%` needed. You could have known **before** the promo that it would lose money.
(For big discounts, the exact form `(1 - discount)^E - 1` gives a little more: `0.9^-2.5 - 1 = +30%`. Still far below 100%.)

### The question to ask before any promo | السؤال اللي تسأله قبل أي Promo

- **AR:** "محتاج زيادة كام % عشان ما أخسرش؟ والمنتج ده يقدر يجيبها؟"
- **EN:** "What % uplift do I need just to not lose? Can this product deliver it?"

### Shallow discounts, thin margins | الخصم الصغير والهامش الضعيف

| Margin before | 5% discount | 10% discount | 15% discount |
|---|---|---|---|
| 20% (rice) | +33% | **+100%** | +300% |
| 30% | +20% | +50% | +100% |
| 40% | +14% | +33% | +60% |

The thinner the margin, the faster break-even explodes. On a 20% margin item, a 20% discount wipes out the whole margin: no volume can pay it back.

---

## 5. When is a discount still worth it?

**AR:** أمتى الخصم يبقى يستاهل رغم إن الربح في المنتج بينزل؟ وأمتى الخسارة الحقيقية أكبر من اللي باينة؟ عندنا أربع حاجات لازم تتحسب:

**EN:** When does a discount still make sense even though the SKU's profit falls? And when is the real loss bigger than it looks? Four things to count:

### a) The supplier funds all or part of the discount | المورد بيدفع الخصم كله أو جزء كبير منه

- **AR:** لو المورد بيدفع جزء من الخصم (Promo funding / scan funding)، الخصم اللي انت بتدفعه بيقل، والـ Break-even بيقل معاه.
- **EN:** If the supplier pays part of the discount (promo or scan funding per unit sold), the part you pay shrinks, and so does break-even.

`Break-even uplift = your part of the discount ÷ (old margin - your part of the discount)`

| Supplier pays per bag | Your part | Margin during promo | Break-even | Rice delivered +25% → |
|---|---|---|---|---|
| 0 SAR | 4 SAR | 4 SAR | 100% | Loses |
| 2 SAR | 2 SAR | 6 SAR | 33% | Still loses |
| 3 SAR | 1 SAR | 7 SAR | 14% | Covers break-even on the SKU |
| 4 SAR (all) | 0 SAR | 8 SAR | 0% | Covers break-even on the SKU |

How to negotiate this: [`../09-promotions/05-promo-roi.md`](../09-promotions/05-promo-roi.md) (break-even funding) and [`../11-purchasing/01-negotiation-preparation.md`](../11-purchasing/01-negotiation-preparation.md).

### b) The discount sells other products: complements | الخصم بيجيب مبيعات في منتجات تانية

- **AR:** زي إنك تخفّض سعر المكرونة، فمبيعات الصلصة تزيد. دي منتجات مكمّلة لبعض (Complementary). في الأرز: البهارات، السمن، الزيت.
- **EN:** Cut the price of pasta and sauce sells more. These are complementary products. For rice: kabsa spices, ghee, cooking oil.
- Count only the **extra** margin on complements, measured in basket data. Halo is real but usually small. Method: [`../09-promotions/04-cannibalization-and-halo.md`](../09-promotions/04-cannibalization-and-halo.md).

### c) Cannibalization: sales moved, not created | الـ Cannibalization: مبيعات اتنقلت مش اتعملت

- **AR:** جزء من الـ 250 كيس الزيادة جه من أنواع الأرز التانية عندك. الزبون كان هيشتري أرز في الحالتين، بس اشترى النوع اللي عليه عرض بهامش أقل.
- **EN:** Part of the extra 250 bags came from your other rice brands. The shopper was buying rice anyway, just the promoted one, at a lower margin.

### d) Stockpiling / pull-forward: next weeks drop | التخزين: الأسابيع الجاية بتقل

- **AR:** الناس اشترت أكتر من احتياجها وخزّنت، فبتشتري أقل في الأسبوعين اللي بعد العرض. يعني جزء من الزيادة مجرد مبيعات اتسحبت من المستقبل.
- **EN:** Shoppers bought more than they needed and stored it, so they buy less in the two weeks after. Part of the uplift is just future sales pulled forward.

### Judge the whole category: before, during and after | بص على ربح الفئة كلها قبل وأثناء وبعد

**AR:** عشان كده الحكم الصح مش على المنتج لوحده. بص على ربح الفئة كلها (Category): أسابيع عادية من غير عرض، مقابل أسبوع العرض + الأسبوعين اللي بعده.

**EN:** So never judge the promoted SKU alone. Compare the whole category's gross profit: normal weeks without the promo vs the promo week plus the two weeks after.

**Hypothetical rice category:** Basmati 5 kg (promoted, margin 8 SAR, 4 SAR on promo) and other rice brands (margin 6 SAR, 600 bags a week normally).

| Week | Basmati units | Basmati GP | Other rice units | Other rice GP | **Category GP** |
|---|---|---|---|---|---|
| Normal week (baseline) | 1,000 | 8,000 | 600 | 3,600 | **11,600** |
| Promo week | 1,250 | 5,000 | 540 | 3,240 | **8,240** |
| Week +1 | 900 | 7,200 | 600 | 3,600 | **10,800** |
| Week +2 | 950 | 7,600 | 600 | 3,600 | **11,200** |
| **3 weeks with promo** | 3,100 | 19,800 | 1,740 | 10,440 | **30,240** |
| **3 normal weeks** | 3,000 | 24,000 | 1,800 | 10,800 | **34,800** |
| **Difference** | +100 | -4,200 | -60 | -360 | **-4,560 (-13.1%)** |

**Net incremental units | الزيادة الحقيقية في الكمية:**

| Step | Units |
|---|---|
| Promo week uplift on Basmati (what the promo report shows: "+25%") | +250 |
| Pull-forward: weeks +1 and +2 (-100, -50) | -150 |
| Cannibalization: other rice brands | -60 |
| **Net extra bags for the category over 3 weeks** | **+40** |

The report said +250. The category gained 40 bags, and paid a 4 SAR discount on all 1,250.

**Now add funding and complements (3 weeks, category GP vs 34,800 baseline):**

| Scenario | Category GP change |
|---|---|
| No supplier funding | **-4,560** |
| Supplier pays 2 SAR per promo bag (+2,500) | -2,060 |
| Supplier pays 3 SAR per promo bag (+3,750) | -810 |
| Supplier pays 3 SAR + 900 SAR extra margin on complements | **+90** |
| Supplier pays all 4 SAR (+5,000) | +440 |

**Read it this way:**

- With 3 SAR funding, the SKU check says "covers break-even" (14% needed, 25% delivered). The category still loses 810 SAR once pull-forward and cannibalization are counted. **The SKU view can pass a promo that the category view fails.**
- Complements turned it slightly positive here, but only because they were measured. Don't assume halo to rescue a promo.
- One more reason to accept a loss: rice is a traffic item (KVI) and the promo brings **new trips** whose basket margin pays for it. Test it, don't assume it: [`04-margin-vs-volume.md`](04-margin-vs-volume.md), section 3.

The full promo P&L (NIGP and promo ROI) is in [`../09-promotions/05-promo-roi.md`](../09-promotions/05-promo-roi.md); baseline and post-promo dip in [`../09-promotions/03-baseline-and-uplift.md`](../09-promotions/03-baseline-and-uplift.md).

---

## 6. More formulas

> باقي المعادلات اللي هتحتاجها: المرونة التقاطعية، وطريقتين لحساب نسبة التغيير، ومتوسطات من الأبحاث.

### Cross-price elasticity | المرونة التقاطعية

`Exy = % change in units of X ÷ % change in price of Y`

- Positive = **substitutes** (they replace each other: oil A up, oil B sells more).
- Negative = **complements** (bought together: pasta down, sauce sells more).
- Near zero = unrelated.

### Two ways to measure % change | طريقتين لحساب نسبة التغيير

- Simple: `%Δ = new ÷ old - 1`. Easy, but the answer depends on the direction you move.
- Midpoint (arc): `%Δ = (new - old) ÷ average(new, old)`. Same answer in both directions. Use it when you compare two points over time.

Rice with both methods:

- Simple: `%ΔQ = 1,250 ÷ 1,000 - 1 = +25.0%`; `%ΔP = 36 ÷ 40 - 1 = -10.0%`; `E = -2.50`
- Midpoint: `%ΔQ = 250 ÷ 1,125 = +22.2%`; `%ΔP = -4 ÷ 38 = -10.5%`; `E = -2.11`

Same data, two numbers. Pick one method and stick to it. This page uses the simple method for the rice story because it matches the promo report.

### Average elasticity in published research | متوسطات من الأبحاث

Two well-known meta-analyses report overall average price elasticities across all the studies they reviewed: about **-1.76** (Tellis, 1988; 367 elasticities) and **-2.62** (Bijmolt, van Heerde & Pieters, 2005; 1,851 elasticities from 81 studies). These are study-wide averages, not a regular-price figure and a promo figure. Use them for orientation only. Always estimate on your own data.

### Indicative ranges by retail type (synthetic, for orientation)

| Retail type | Example item | Regular-price E | Promo E | Why |
|---|---|---|---|---|
| Grocery staple | Basmati rice 5 kg | -0.8 to -1.5 | -2.5 to -4 | Stockpiling: shoppers buy ahead on deal |
| Grocery impulse | Chocolate bar | -1.5 to -2.5 | -2 to -3 | Easy to switch brands |
| Pharmacy OTC | Paracetamol 24s | -0.3 to -0.8 | -1 to -1.5 | Need-driven; brand trust |
| Pharmacy beauty | Moisturiser 50 ml | -1.2 to -2 | -2 to -3.5 | Discretionary, comparable |
| Electronics | 55" TV | -2 to -4 | -3 to -6 | High ticket, easy online comparison |
| Fashion | Basic T-shirt | -1 to -2 | -2 to -4 (end of season) | Seasonal value decay |
| DIY | Paint 4 L | -0.8 to -1.5 | -1.5 to -2.5 | Project-driven, low frequency |

---

## 7. More worked examples

> نفس الأفكار على منتجات تانية: صيدلية، تلفزيونات، أرز، شاحن.

All prices in SAR, hypothetical. Simple % change unless stated.

### 7.1 Own-price E: pharmacy vs electronics

**Paracetamol 24s (pharmacy)**

- Price 10 → 11 SAR = **+10%**. Units 500 → 480 = **-4%**.
- `E = -4 ÷ 10 = -0.4` → inelastic (the example from section 2).
- Revenue 5,000 → 5,280 SAR. The increase paid off.

**55" TV (electronics)**

- Price 2,000 → 1,800 SAR = **-10%**. Units 50 → 65 = **+30%**.
- `E = 30 ÷ -10 = -3` → very elastic.
- Revenue 100,000 → 117,000 SAR.

### 7.2 Regular vs promo: the same Basmati rice 5 kg

Start: 40 SAR, 1,000 bags a week.

| Move | New price | Price change | New units | Units change | E |
|---|---|---|---|---|---|
| Quiet permanent cut | 39 | -2.5% | 1,025 | +2.5% | **-1.0** |
| Promo with shelf tag (section 3) | 36 | -10% | 1,250 | +25% | **-2.5** |

Same product, regular E -1.0, promo E -2.5. Part of the promo response is stockpiling (section 5).

### 7.3 Cross-price

- **Substitutes:** Oil A 20 → 22 SAR (+10%). Oil B units 300 → 330 (+10%). `Exy = 10 ÷ 10 = +1.0`.
- **Complements:** Pasta 5 → 4 SAR (-20%). Sauce units 200 → 230 (+15%). `Exy = 15 ÷ -20 = -0.75`.

### 7.4 Break-even: moisturiser (pharmacy beauty)

- Net price (ex VAT) 50 SAR, cost 30 SAR → margin 20 SAR (40%).
- Discount 10% = 5 SAR → price 45, margin 15 SAR.
- Break-even = `5 ÷ (20 - 5) = 33%`.
- If promo E = -2, units grow only ~20%: 100 → 120.
- GP before: `100 × 20 = 2,000 SAR`. During: `120 × 15 = 1,800 SAR`. **We lose 200 SAR a week.**

### 7.5 20W phone charger (electronics)

Elastic product, revenue up, profit still down. Prices ex VAT.

| | Before | During |
|---|---|---|
| Price | 60 SAR | 51 SAR (-15%) |
| Unit cost | 36 SAR | 36 SAR |
| Margin | 24 SAR (40%) | 15 SAR |
| Weekly units | 200 | 290 (+45%) |
| Revenue | 12,000 SAR | 14,790 SAR |
| Gross profit | 4,800 SAR | 4,350 SAR |

- Simple E = `45 ÷ -15 = -3.0`. Midpoint E: `%ΔQ = 90 ÷ 245 = +36.7%`; `%ΔP = -9 ÷ 55.5 = -16.2%`; `E = -2.27`.
- Break-even = `9 ÷ (24 - 9) = 60%` → needs `4,800 ÷ 15 = 320` units. It sold 290.
- **Lesson:** "elastic" does not mean "profitable to cut". Revenue rose 23%, gross profit fell 450 SAR a week.

---

## 8. Excel templates

> قالبين جاهزين: واحد تراجع بيه أي Promo قبل ما توقّع، وواحد تحكم بيه على الفئة كلها بعد العرض.

### 8.1 Promo check (one row per promo proposal)

Inputs in A-G, formulas in H-S. Row 2 holds the rice example.

| Col | Header | Row 2 (rice) | Formula |
|---|---|---|---|
| A | Item | Basmati rice 5 kg | input |
| B | Regular price | 40 | input |
| C | Unit cost | 32 | input |
| D | Promo price | 36 | input |
| E | Supplier funding per unit | 0 | input |
| F | Units per week before | 1,000 | input |
| G | Units per week during (actual or forecast) | 1,250 | input |
| H | Old margin | 8 | `=B2-C2` |
| I | Discount | 4 | `=B2-D2` |
| J | Discount % | 10.0% | `=I2/B2` |
| K | Margin during promo (incl. funding) | 4 | `=D2-C2+E2` |
| L | Break-even uplift | 100.0% | `=IF(K2<=0,"Impossible",(I2-E2)/K2)` |
| M | Actual / forecast uplift | 25.0% | `=G2/F2-1` |
| N | E (simple) | -2.50 | `=M2/(D2/B2-1)` |
| O | E (midpoint) | -2.11 | `=((G2-F2)/AVERAGE(F2,G2))/((D2-B2)/AVERAGE(B2,D2))` |
| P | GP per week before | 8,000 | `=F2*H2` |
| Q | GP per week during | 5,000 | `=G2*K2` |
| R | GP change % | -37.5% | `=Q2/P2-1` |
| S | Verdict | Loses GP: needs +100% | `=IF(K2<=0,"Loses GP: no volume can pay it back",IF(M2>=L2,"Covers break-even on the SKU","Loses GP: needs +"&TEXT(L2,"0%")))` |

`L` uses `(discount - funding) ÷ margin during promo`, which is the same as `your part ÷ (old margin - your part)`. Put 2, 3 or 4 in E2 to reproduce the funding table in section 5a.

For a **forecast** instead of actuals, fill G with `=F2*(1+ABS(E)*J2)` using your estimated promo E.

### 8.2 Category check: promo week + 2 weeks after

Sheet `Category`. One block per SKU in the category; add rows for more SKUs.

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| 1 | SKU | Margin normal | Margin on promo | Baseline units/week | Promo week units | Week +1 units |
| 2 | Basmati 5 kg | 8 | 4 | 1,000 | 1,250 | 900 |
| 3 | Other rice | 6 | 6 | 600 | 540 | 600 |

| | G | H | I | J |
|---|---|---|---|---|
| 1 | Week +2 units | GP 3 normal weeks | GP 3 weeks with promo | Difference |
| 2 | 950 | `=3*D2*B2` → 24,000 | `=E2*C2+(F2+G2)*B2` → 19,800 | `=I2-H2` → -4,200 |
| 3 | 600 | `=3*D3*B3` → 10,800 | `=E3*C3+(F3+G3)*B3` → 10,440 | `=I3-H3` → -360 |

- Category GP difference: `=SUM(J2:J3)` → **-4,560**
- Net incremental units: `=SUM(E2:G3)-3*SUM(D2:D3)` → **+40**
- Add supplier funding: `=SUM(J2:J3)+E2*funding_per_unit`. Add measured complement margin on its own line.

---

## 9. Python script: promo check

> نفس الحسابات بالكود. شغّله على المثال، وبعدين حط أرقامك.

Standard library only. Copy into `promo_check.py` and run `python promo_check.py`.

```python
def promo_check(price, cost, promo_price, units_before, units_during, funding=0.0):
    """One promo on one SKU. Money per unit, all on the same basis (e.g. ex VAT)."""
    old_margin = price - cost
    discount = price - promo_price
    your_part = discount - funding                   # the part of the discount you pay
    new_margin = old_margin - your_part              # margin per unit during the promo
    break_even = your_part / new_margin if new_margin > 0 else float("inf")
    uplift = units_during / units_before - 1
    price_change = promo_price / price - 1
    mid_q = (units_during - units_before) / ((units_before + units_during) / 2)
    mid_p = (promo_price - price) / ((price + promo_price) / 2)
    gp_before = units_before * old_margin
    gp_during = units_during * new_margin
    return {
        "old_margin": old_margin,
        "new_margin": new_margin,
        "break_even_uplift": break_even,
        "actual_uplift": uplift,
        "E_simple": uplift / price_change,
        "E_midpoint": mid_q / mid_p,
        "gp_before": gp_before,
        "gp_during": gp_during,
        "gp_change": gp_during / gp_before - 1,
        "units_needed": gp_before / new_margin if new_margin > 0 else float("inf"),
        "verdict": "covers break-even on the SKU" if uplift >= break_even else "loses gross profit",
    }


def category_check(skus, funding=0.0, complement_margin=0.0):
    """skus: dict name -> (margin_normal, margin_promo, baseline, [promo week, week+1, week+2]).
    funding is per promo unit and applies to the promoted SKU (the one whose margin drops)."""
    base = promo = 0.0
    net_units = 0
    for m_normal, m_promo, baseline, (w0, w1, w2) in skus.values():
        base += 3 * baseline * m_normal
        extra = funding if m_promo < m_normal else 0.0
        promo += w0 * (m_promo + extra) + (w1 + w2) * m_normal
        net_units += w0 + w1 + w2 - 3 * baseline
    promo += complement_margin
    return {"gp_baseline": base, "gp_with_promo": promo,
            "difference": promo - base, "change": promo / base - 1, "net_units": net_units}


if __name__ == "__main__":
    rice = promo_check(price=40, cost=32, promo_price=36, units_before=1000, units_during=1250)
    for k, v in rice.items():
        print(f"{k:18s} {v}" if isinstance(v, str) else f"{k:18s} {v:,.3f}")

    print("\nSupplier funding per bag:")
    for f in (0, 2, 3, 4):
        r = promo_check(40, 32, 36, 1000, 1250, funding=f)
        print(f"  {f} SAR -> break-even {r['break_even_uplift']:.0%}, {r['verdict']}")

    category = {
        "Basmati 5 kg": (8, 4, 1000, [1250, 900, 950]),
        "Other rice":   (6, 6, 600, [540, 600, 600]),
    }
    print("\nCategory, promo week + 2 weeks after:")
    for f, comp in [(0, 0), (2, 0), (3, 0), (3, 900), (4, 0)]:
        c = category_check(category, funding=f, complement_margin=comp)
        print(f"  funding {f}, complements {comp}: {c['gp_baseline']:,.0f} -> "
              f"{c['gp_with_promo']:,.0f} ({c['difference']:+,.0f}, {c['change']:+.1%}), "
              f"net units {c['net_units']:+d}")
```

Output:

```
old_margin         8.000
new_margin         4.000
break_even_uplift  1.000
actual_uplift      0.250
E_simple           -2.500
E_midpoint         -2.111
gp_before          8,000.000
gp_during          5,000.000
gp_change          -0.375
units_needed       2,000.000
verdict            loses gross profit

Supplier funding per bag:
  0 SAR -> break-even 100%, loses gross profit
  2 SAR -> break-even 33%, loses gross profit
  3 SAR -> break-even 14%, covers break-even on the SKU
  4 SAR -> break-even 0%, covers break-even on the SKU

Category, promo week + 2 weeks after:
  funding 0, complements 0: 34,800 -> 30,240 (-4,560, -13.1%), net units +40
  funding 2, complements 0: 34,800 -> 32,740 (-2,060, -5.9%), net units +40
  funding 3, complements 0: 34,800 -> 33,990 (-810, -2.3%), net units +40
  funding 3, complements 900: 34,800 -> 34,890 (+90, +0.3%), net units +40
  funding 4, complements 0: 34,800 -> 35,240 (+440, +1.3%), net units +40
```

---

## 10. Monday in the store

> خمس حاجات تعملها الأسبوع ده، مش بس تقرا عنها.

> 🗓️ **This week:**
>
> 1. **Before you sign any promo**, write three numbers on the form: break-even uplift `discount ÷ (old margin - discount)`, the SKU's historical promo E (without Ramadan weeks), and the expected uplift (`|E| × discount %`). If expected < break-even, ask the supplier to fund the gap or say no.
> 2. **Ask the supplier for funding in SAR per unit**, then recalculate break-even with your part only (section 5a).
> 3. **Pick your 10 KVIs** (rice, oil, milk: items shoppers know by heart). Keep these price-competitive. Work margin on the rest.
> 4. **Pull last month's top promo** and redo it for the category: promo week + 2 weeks after, minus the drop in substitute SKUs (template 8.2).
> 5. **Find 3 "raise candidates"**: SKUs with |E| < 1 and below-average margin (often OTC pharmacy, niche brands). Test a small increase (3-5%) in a few stores for 4 weeks.

---

## 11. Common mistakes

> غلطات بتتكرر كتير، وكل واحدة بتكلّف فلوس.

1. **Judging a promo by units or revenue.** Rice: units +25%, revenue +12.5%, gross profit -37.5%.
2. **No break-even before the promo.** The 100% was knowable before the first bag was sold.
3. **Judging the SKU alone.** The report showed +250 bags; the category gained 40 over 3 weeks. Always check the 2 weeks after and the substitute SKUs.
4. **Mixing up elastic and inelastic.** |E| > 1 = elastic; |E| < 1 = inelastic. -0.6 is inelastic, not "a little elastic". And elastic does not mean "profitable to cut".
5. **Using one elasticity for everything.** Paracetamol (-0.4) and a TV (-3) behave nothing alike, and regular E differs from promo E for the same item (rice: -1.0 vs -2.5).
6. **Mixing price bases.** Shelf price with VAT against cost without VAT inflates the margin and understates break-even.

More pitfalls that appear when you estimate E from data are in section 13.

---

## 12. Memory cues

> سطور قصيرة تفتكر بيها الفكرة كلها.

- **"Below 1, they don't care. Above 1, they count every riyal."** / "أقل من 1 مش فارق معاهم، أكبر من 1 بيعدّوا الريال."
- **"Sold more, earned less."** / "بعت أكتر وكسبت أقل."
- **"Before the discount: how many extra units just to not lose?"** / "قبل الخصم: محتاج زيادة كام % عشان ما أخسرش؟"
- **"Judge the category, not the SKU."** / "احكم على الفئة، مش على المنتج."
- **"Positive = substitute, negative = companion."**

---

## 13. Estimating elasticity from history (the right way)

> إزاي تحسب الـ E من داتا محلك: 52 أسبوع على الأقل، وتفصل العروض والمواسم.

### Data you need

| Column | Notes |
|---|---|
| Week | ≥ 52 weeks, ideally 104 so each season appears twice |
| Avg net price paid | Sales value ÷ units, per week |
| Units | Per week, same store set throughout |
| Promo flag | 1 if on promotion that week |
| Display / feature flag | If available (Dunnhumby `causal_data`) |
| Season flags | Ramadan, Eid, back to school, White Friday, salary week |

### Model

`ln(Units) = a + E × ln(Price) + b1 × Promo + b2 × Display + b3 × Ramadan + ... + error`

The coefficient on `ln(Price)` is the elasticity. The log-log form means the coefficient reads directly as "% change in units for 1% change in price".

### Excel template layout

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| 1 | Week | Price | Units | Promo | Ramadan | LN_Price | LN_Units |
| 2 | 2025-W01 | 36.0 | 1,250 | 1 | 0 | `=LN(B2)` | `=LN(C2)` |
| 3 | 2025-W02 | 40.0 | 900 | 0 | 0 | `=LN(B3)` | `=LN(C3)` |

- Quick elasticity, price only: `=SLOPE(G2:G105,F2:F105)`
- Fit quality: `=RSQ(G2:G105,F2:F105)`
- With controls (Excel 365 dynamic array): `=LINEST(G2:G105,CHOOSE({1,2,3},F2:F105,D2:D105,E2:E105),TRUE,TRUE)`
  LINEST returns coefficients **in reverse order** of the X columns: first value = Ramadan, then Promo, then LN_Price, then intercept. Row 2 of the output holds standard errors. If `|coefficient ÷ std error| < 2`, do not trust the estimate.
- Predicted units at a new price P: `=EXP(intercept + E*LN(P) + b_promo*promo)`

### Python (pandas + numpy, no extra libraries)

```python
import numpy as np
import pandas as pd

def estimate_elasticity(df, price_col="price", units_col="units", controls=()):
    """Log-log OLS. df has one row per week. Returns dict of coefficients."""
    d = df[(df[price_col] > 0) & (df[units_col] > 0)].copy()
    X = np.column_stack([np.ones(len(d)), np.log(d[price_col])] +
                        [d[c].to_numpy(dtype=float) for c in controls])
    y = np.log(d[units_col].to_numpy(dtype=float))
    beta, *_ = np.linalg.lstsq(X, y, rcond=None)
    resid = y - X @ beta
    dof = len(y) - X.shape[1]
    sigma2 = resid @ resid / dof
    se = np.sqrt(np.diag(sigma2 * np.linalg.inv(X.T @ X)))
    names = ["intercept", "elasticity"] + list(controls)
    r2 = 1 - (resid @ resid) / ((y - y.mean()) @ (y - y.mean()))
    out = {n: (round(float(b), 3), round(float(s), 3)) for n, b, s in zip(names, beta, se)}
    out["r2"] = round(float(r2), 3)
    return out

# Synthetic check: regular price moves 39-41, promo prices 36 and 34; true elasticity -1.8, promo adds 30%
rng = np.random.default_rng(7)
weeks = 104
price = rng.choice([40, 41, 39, 36, 34], weeks).astype(float)
promo = (price < 37).astype(int)
ramadan = np.zeros(weeks); ramadan[[10, 11, 12, 13, 62, 63, 64, 65]] = 1
units = np.exp(10.5 - 1.8 * np.log(price) + 0.26 * promo + 0.35 * ramadan
               + rng.normal(0, 0.08, weeks))
df = pd.DataFrame({"price": price, "units": units, "promo": promo, "ramadan": ramadan})
print(estimate_elasticity(df, controls=("promo", "ramadan")))
# -> elasticity about -1.77 (SE 0.28), promo +0.26, ramadan +0.33, r2 0.94
```

> When price only changes on promo weeks, price and promo flag move together and the model cannot separate them. You then get one combined "deal elasticity". That is fine for promo planning, but not for setting regular prices.

### SQL: weekly price and units per product (Dunnhumby Complete Journey)

```sql
-- transaction_data: household_key, BASKET_ID, DAY, PRODUCT_ID, QUANTITY, SALES_VALUE,
--                   STORE_ID, RETAIL_DISC, TRANS_TIME, WEEK_NO, COUPON_DISC, COUPON_MATCH_DISC
-- Discounts are stored as negative numbers.
SELECT
    t.PRODUCT_ID,
    t.WEEK_NO,
    SUM(t.QUANTITY)                                                    AS units,
    SUM(t.SALES_VALUE)                                                 AS sales_paid,
    SUM(t.SALES_VALUE) / NULLIF(SUM(t.QUANTITY), 0)                    AS avg_price_paid,
    SUM(t.SALES_VALUE - t.RETAIL_DISC - t.COUPON_MATCH_DISC)
        / NULLIF(SUM(t.QUANTITY), 0)                                   AS avg_shelf_price,
    MAX(CASE WHEN c.display <> '0' THEN 1 ELSE 0 END)                  AS on_display,
    MAX(CASE WHEN c.mailer  <> '0' THEN 1 ELSE 0 END)                  AS in_mailer
FROM transaction_data t
LEFT JOIN causal_data c
       ON c.PRODUCT_ID = t.PRODUCT_ID AND c.STORE_ID = t.STORE_ID AND c.WEEK_NO = t.WEEK_NO
WHERE t.QUANTITY > 0
GROUP BY t.PRODUCT_ID, t.WEEK_NO;
```

Feed the output into `estimate_elasticity()` with `controls=("on_display", "in_mailer")`.

### Cross-elasticity in one extra column

Add `ln(competitor_or_substitute_price)` as a control. Its coefficient is the cross-elasticity. Example: private label rice units on ln(national brand rice price). A coefficient of +0.6 means a 10% NB price rise lifts PL units 6%.

### Pitfalls when estimating

| Mistake | Why it hurts | Fix |
|---|---|---|
| Reading elasticity off one promo week | Display, flyer and stock-up inflate the response | Use ≥ 52 weeks and control for display/feature |
| Ignoring Ramadan / Eid / salary week | Demand spikes look like price response | Add season dummies; see `../13-seasonality-gcc/` |
| Using revenue instead of units | Revenue already contains price, so the estimate is biased | Regress units |
| Mixing stores that opened or closed | Volume changes from store count | Use a like-for-like store set |
| Treating post-promo dip as noise | Overstates true incremental volume | Model the 2-4 weeks after promo separately (`../09-promotions/03-baseline-and-uplift.md`) |
| Assuming the same E at every price | Elasticity often grows near price thresholds (9.95 → 10.50) | Test threshold dummies |
| Positive elasticity reported | Usually a confound (price rose while distribution grew) | Check distribution, stock-outs, data errors |
| Simple % instead of midpoint | Same rice data gives -2.5 or -2.11 depending on method | Use midpoint (arc) when comparing two points |

---

## 14. Open-data case study: elasticity on Dunnhumby

> تمرين على داتا مفتوحة: تحسب الـ E لـ 20 منتج وتقرر مين ترفع سعره ومين تعمله عروض.

1. Load `transaction_data.csv`, `product.csv`, `causal_data.csv`.
2. Pick one `COMMODITY_DESC` with many price changes, e.g. `SOFT DRINKS` or `FROZEN PIZZA`.
3. Keep the top 20 `PRODUCT_ID`s by units. Run the SQL above.
4. For each product, run `estimate_elasticity()` with display and mailer controls.
5. Drop products with fewer than 40 weeks of sales or fewer than 3 distinct prices.
6. Plot elasticity (x) vs gross margin % (y). Products in the top-left (low sensitivity, high margin) are candidates for small price increases. Products in the bottom-right are promo engines.
7. Compare `BRAND = 'Private'` vs `'National'` average elasticity. Expect private label to be less elastic on its own price but sensitive to the national-brand price.

**What to write up:** a table with product, weeks, elasticity, std error, R², margin %, recommended action (raise / hold / promo-only).

Batch version for many products: [`../07-data-analysis-and-kpis/analysis/elasticity.md`](../07-data-analysis-and-kpis/analysis/elasticity.md).

---

## 15. Claude-ready prompt

> prompt جاهز تديه لـ Claude مع الداتا الأسبوعية، ويطلعلك الـ E والـ Break-even والقرار لكل SKU.

```
Role: senior retail pricing analyst.
Input: a weekly table with columns [week, sku, price, units, promo_flag,
display_flag, season_flag, unit_cost]. State whether price and cost
include VAT; if shelf prices include 15% VAT, divide price by 1.15 first.

Tasks:
1. Data checks: weeks per SKU, distinct price points, zero/negative rows,
   stock-out suspects (units = 0 while price normal). List problems first.
2. For each SKU with >= 40 weeks and >= 3 price points, fit
   ln(units) = a + E*ln(price) + b1*promo + b2*display + b3*season.
   Report E, standard error, R2.
3. Margin per unit = net price - unit cost. For a 10% promo, discount =
   10% of net price; break-even uplift = discount / (margin - discount).
   If supplier funding per unit is given, use (discount - funding) instead
   of discount. Expected uplift = |promo E| x 10%.
4. Classify each SKU: "raise candidate" (|E| < 1 and margin below
   category average), "promo engine" (|E| > 2.5 and expected uplift
   > break-even uplift), "hold" otherwise.
5. For promos already run: compare category GP for the promo week + 2
   weeks after vs baseline weeks (count post-promo dip and drop in
   substitute SKUs).
Output: one table (SKU, weeks, E, SE, R2, margin, break-even uplift,
expected uplift for -10%, class, one-line action), then 3 bullet
recommendations. State every assumption. Do not invent data.
```

Skill version: [`../07-data-analysis-and-kpis/skills/price-elasticity/SKILL.md`](../07-data-analysis-and-kpis/skills/price-elasticity/SKILL.md).

---

## 16. Mini quiz

> أسئلة من السهل للصعب. جاوب الأول وبعدين بُص على الإجابات تحت.

1. A product has E = -2.2. Elastic or inelastic? If you cut the price 5%, roughly how much do units change, and does revenue go up or down?
2. In a supermarket, ground coffee drops 10% in price and coffee creamer units rise 4%. What is the cross-price elasticity? Substitutes or complements?
3. A yogurt 4-pack goes from 12 to 10 SAR, and weekly units go from 300 to 380. Calculate E with the **midpoint (arc)** method.
4. A shampoo has a net price (ex VAT) of 25 SAR and a cost of 15 SAR. The supplier wants a 15% discount (not supplier-funded). (a) What units uplift do you need to hold profit? (b) If promo E is about -3, do you accept?
5. Promo on sunflower oil Brand A, baseline 600 units/week. Promo week: Brand A sells 1,050, Brand B (also yours) drops 90 below normal. The next two weeks Brand A sells 540, then 570. What are the net incremental units for the category?
6. Rice example (price 40, cost 32, promo 36). The supplier offers 1 SAR per promo bag. New break-even? Does +25% cover it?
7. Same rice, no funding. What promo price would need only +25% to break even?

### Extra practice (number crunching)

8. Price goes 15.00 → 13.50 SAR and units 400 → 520. Midpoint elasticity?
9. E = -0.6 on a pharmacy OTC item with 35% margin. Should you cut price 10% to grow volume?
10. Your LINEST gives price coefficient -1.9 with standard error 1.4. What do you do?
11. Cross-elasticity of PL rice to NB rice price is +0.8. NB supplier raises cost and you pass +8% to the shelf. Effect on PL units?

<details>
<summary><b>Answers (click to open)</b></summary>

1. |E| > 1 → **elastic**. Units ≈ +11% (2.2 × 5). Revenue goes **up**: `0.95 × 1.11 = 1.055`, about +5.5%.
2. `Exy = +4 ÷ -10 = -0.4`. Negative → **complements** (bought together).
3. `%ΔQ = 80 ÷ 340 = +23.5%`; `%ΔP = -2 ÷ 11 = -18.2%`; `E = 23.5 ÷ -18.2 = -1.29`.
4. (a) Margin 10 SAR, discount 3.75 SAR → `3.75 ÷ (10 - 3.75) = +60%`. (b) E = -3 gives about +45% (3 × 15). Below 60% → **no**. Check: 100 units × 10 = 1,000 SAR before; 145 × 6.25 = 906 SAR during. Accept only if the supplier funds the gap or the category view (with complements) covers it.
5. Gross uplift +450 (the report says "+75%"). Pull-forward: -60 and -30. Cannibalization: -90. Net = `450 - 60 - 30 - 90 = 270 units` over 3 weeks.
6. Your part = 3 SAR → `3 ÷ (8 - 3) = 60%`. +25% does not cover it. GP during: `1,250 × 5 = 6,250` vs 8,000.
7. Need `x ÷ (8 - x) = 25%` → `x = 1.6 SAR` → promo price **38.40 SAR** (a 4% discount). But a 4% discount will not deliver +25%: with E = -2.5 expect about +10%. On a 20% margin item with E = -2.5, no discount depth reaches break-even on its own. You need supplier funding or a category reason (section 5).
8. `%ΔQ = 120 ÷ 460 = 26.1%`, `%ΔP = -1.5 ÷ 14.25 = -10.5%`, `E = -2.48`.
9. Expected uplift ≈ 6%; break-even = `0.10 ÷ (0.35 - 0.10) = 40%`. No. Consider a small increase instead.
10. t ≈ 1.36; not reliable. Add weeks or price variation, or use a category-level estimate.
11. About +6.4%, if PL price is held.

</details>

---

## Sources (links only)

- Tellis (1988), "The Price Elasticity of Selective Demand: A Meta-Analysis of Econometric Models of Sales", JMR 25(4): https://journals.sagepub.com/doi/10.1177/002224378802500401
- Bijmolt, van Heerde & Pieters (2005): https://doi.org/10.1509/jmkr.42.2.141.62296
- Dunnhumby Complete Journey user guide (in download pack): https://www.dunnhumby.com/source-files/
- Background on cross elasticity: https://en.wikipedia.org/wiki/Cross_elasticity_of_demand
