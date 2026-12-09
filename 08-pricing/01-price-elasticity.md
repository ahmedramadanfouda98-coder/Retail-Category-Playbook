# مرونة السعر (Price Elasticity)

> 📄 [حمّل ملخص PDF لمرونة السعر](price-elasticity.pdf)

> 🧮 **جرّب [الحاسبة التفاعلية](https://ahmedramadanfouda98-coder.github.io/Retail-Category-Playbook/08-pricing/calculator/)**: حط السعر والتكلفة والخصم، وشوف العرض مربح ولا خسران.
> على GitHub الملف بيفتح ككود. نزّله وافتحه في المتصفح، أو افتحه من GitHub Pages لو مفعّلة.

> كل الأرقام في الصفحة دي افتراضية للشرح.
> مفيش أي بيانات لشركة أو مورد أو عميل حقيقي.

**في الصفحة دي:**

1. [خصم 10% خسّر المحل 37.5% من الربح](#hook)
2. [مثال الأرز بالأرقام](#rice)
3. [الـ Break-even](#break-even)
4. [أمتى الخصم يستاهل؟](#worth-it)
5. [إضافات للي عايز يتعمق](#extras)

---

<a id="hook"></a>

## 1️⃣ خصم 10% خسّر المحل 37.5% من الربح

خصم 10% على الأرز زوّد المبيعات 25%… وخسّر المحل 37.5% من الربح.
إزاي ده يحصل؟

لو شغال في المشتريات (Procurement)، أو التسعير (Pricing)، أو إدارة الفئات (Category Management)، الصفحة دي ليك.

السبب إن المحل ما حسبش الـ Break-even قبل الخصم.
الـ Break-even هو نسبة الزيادة في المبيعات اللي محتاجها عشان الربح يفضل زي ما هو.

كان محتاج يبيع 100% زيادة (يعني الضعف) عشان ما يخسرش.
وباع 25% زيادة بس.

هنشرح ده خطوة بخطوة، وكمان الـ Price Elasticity اللي بتخليك تعرف ده من قبل ما تخصم.
الـ Price Elasticity هي الرقم اللي بيقيس حساسية الناس للسعر.

---

<a id="rice"></a>

## 2️⃣ مثال الأرز بالأرقام

> مثال افتراضي: كيس أرز بسمتي 5 كيلو، فرع واحد، أسبوع واحد.
> الأسعار من غير ضريبة القيمة المضافة (prices ex VAT).

### الأول، تلات مصطلحات

- الـ Promo: خصم مؤقت على منتج عشان تزوّد مبيعاته.
- الـ Margin: اللي بتكسبه في الكيس الواحد، يعني السعر ناقص التكلفة.
- الـ Gross Profit: الربح الإجمالي، يعني الـ Margin في عدد الأكياس.

### الحكاية

كيس الأرز سعره 40 ريال وتكلفته 32 ريال.
يعني الـ Margin 8 ريال.

نزّلناه لـ 36 ريال، يعني خصم 10%.
فالـ Margin بقى 4 ريال، يعني نص الربح في الكيس راح.

المبيعات زادت من 1,000 لـ 1,250 كيس في الأسبوع.
يعني زيادة 25% بس.

**قبل العرض**

<div dir="rtl">

| البند | القيمة |
|---|---|
| السعر | 40 ريال |
| التكلفة | 32 ريال |
| الـ Margin في الكيس | 8 ريال |
| الـ Margin كنسبة من السعر | 20.0% |
| المبيعات في الأسبوع | 1,000 كيس |
| الإيراد في الأسبوع | 40,000 ريال |
| الـ Gross Profit في الأسبوع | 8,000 ريال |

</div>

**أثناء العرض**

<div dir="rtl">

| البند | القيمة |
|---|---|
| السعر | 36 ريال |
| التكلفة | 32 ريال |
| الـ Margin في الكيس | 4 ريال |
| الـ Margin كنسبة من السعر | 11.1% |
| المبيعات في الأسبوع | 1,250 كيس |
| الإيراد في الأسبوع | 45,000 ريال |
| الـ Gross Profit في الأسبوع | 5,000 ريال |

</div>

**التغيير**

<div dir="rtl">

| البند | التغيير |
|---|---|
| السعر | نقص 10% |
| الـ Margin في الكيس | نقص 50% |
| الـ Margin كنسبة | نقص 8.9 نقطة |
| المبيعات | زيادة 25% |
| الإيراد | زيادة 12.5% |
| الـ Gross Profit | نقص 37.5% |

</div>

### الخطوة 1: نحسب الـ Price Elasticity (E)

الـ E بتقولك: لما السعر يتغير 1%، الكمية المباعة بتتغير كام %.

```
E = % change in units ÷ % change in price
Rice: E = +25% ÷ -10% = -2.5
```

مثال تاني بسيط: السعر زاد 10% والكمية المباعة قلّت 4%.

```
E = -4 ÷ 10 = -0.4
```

يعني كل 1% زيادة في السعر، المبيعات بتقل 0.4% بس.

الرقم غالبًا بالسالب (السعر يزيد، الكمية تقل).
فبنبص عليه من غير السالب ونقارنه بـ 1:

<div dir="rtl">

| الـ E من غير السالب | المعنى |
|---|---|
| أقل من 1 (Inelastic) | الناس مش حساسة للسعر. خصم 10% يجيب أقل من 10% زيادة، والإيراد بينزل |
| حوالي 1 (Unit elastic) | الكمية بتتحرك قد السعر بالظبط. خصم 10% يجيب حوالي 10% زيادة، والإيراد تقريبًا زي ما هو |
| أكبر من 1 (Elastic) | الناس حساسة جدًا للسعر. خصم 10% يجيب أكتر من 10% زيادة، والإيراد بيزيد، لكن الربح يعتمد على الـ Margin |

</div>

الأرز هنا الـ E بتاعه 2.5 من غير السالب.
يعني المنتج حساس جدًا للسعر، ومع ذلك خسرنا.

### الخطوة 2: نحسب الـ Gross Profit

```
Before: 8 × 1,000 = 8,000 SAR
During: 4 × 1,250 = 5,000 SAR
Change: 5,000 ÷ 8,000 - 1 = -37.5%
```

يعني بعت أكتر وكسبت أقل.
حتى الإيراد زاد 12.5%، بس الربح نزل.

إن الناس تشتري أكتر لما السعر ينزل مش كفاية.
لازم الزيادة تكون أكبر من اللي بتخسره في كل كيس.

ولسه فيه حاجتين بيخلّوا الخسارة الحقيقية أكبر من كده.
هنشرحهم في [الإضافات](#extras).

---

<a id="break-even"></a>

## 3️⃣ الـ Break-even

يعني نسبة الزيادة اللي محتاجها في المبيعات عشان الربح يفضل زي ما هو، من غير مكسب ولا خسارة.

```
Break-even = discount
           ÷ (old margin - discount)
Rice:  4 ÷ (8 - 4) = 4 ÷ 4 = 100%
```

كل الأرقام هنا بالريال في الكيس.
والـ Margin القديم ناقص الخصم هو ببساطة الـ Margin الجديد.

يعني كان لازم تبيع الضعف (2,000 كيس) عشان الربح يفضل 8,000 ريال.
والعرض جاب 25% بس.

### المعادلة جاية منين؟

عايزين الربح بعد الخصم يساوي الربح قبله:

```
new units × new margin
  = old units × old margin
new units ÷ old units
  = 8 ÷ 4 = 2  →  +100%
units needed = 8,000 ÷ 4 = 2,000
```

### نفس المعادلة بالنسب

لو بتحب تشتغل بالنسب من السعر:
الخصم 10% من السعر، والـ Margin قبل الخصم 20% من السعر.

```
Break-even = d ÷ (m - d)
Rice:        10% ÷ (20% - 10%) = 100%
```

نفس الإجابة.
الجدول الجاهز لأي Margin وأي خصم في [`04-margin-vs-volume.md`](04-margin-vs-volume.md).

### قارنها باللي الـ E متوقعاه

```
Expected uplift ≈ |E| × discount %
Rice:             2.5 × 10% = 25%
Needed:           100%
```

يعني كان ممكن تعرف إن العرض هيخسر من قبل ما تبيع أول كيس.

في الخصومات الكبيرة فيه حساب أدق بيدي رقم أعلى شوية، وبرضه بعيد جدًا عن 100%:

```
(1 - discount)^E - 1 = 0.9^-2.5 - 1 = +30%
```

### السؤال اللي تسأله قبل أي Promo

> «محتاج زيادة كام % عشان ما أخسرش؟ والمنتج ده يقدر يجيبها؟»

### الخصم الصغير والـ Margin الضعيف

كل ما الـ Margin يقل، الـ Break-even بيطير:

**لو الـ Margin عشرين في المية (زي الأرز)**

<div dir="rtl">

| الخصم | الزيادة المطلوبة |
|---|---|
| 5% | 33% |
| 10% | 100% |
| 15% | 300% |

</div>

**لو الـ Margin تلاتين في المية**

<div dir="rtl">

| الخصم | الزيادة المطلوبة |
|---|---|
| 5% | 20% |
| 10% | 50% |
| 15% | 100% |

</div>

**لو الـ Margin أربعين في المية**

<div dir="rtl">

| الخصم | الزيادة المطلوبة |
|---|---|
| 5% | 14% |
| 10% | 33% |
| 15% | 60% |

</div>

ولو الخصم قد الـ Margin كله (خصم 20% على Margin 20%)، مفيش أي كمية تعوّض.

### تنبيه على الضريبة

السعر والتكلفة والخصم لازم يكونوا على نفس الأساس.
لو أسعار الرف عندك فيها ضريبة (15% في السعودية)، اقسم على 1.15 الأول واستخدم التكلفة من غير ضريبة.
التفاصيل في [`README.md`](README.md).

---

<a id="worth-it"></a>

## 4️⃣ أمتى الخصم يبقى يستاهل رغم إن الربح بينزل؟

فيه حالتين ممكن الخصم فيهم يستاهل:

### أ) لو المورد بيدفع الخصم كله أو جزء كبير منه

دعم المورد (Supplier funding): فلوس بيدفعها المورد عن كل كيس اتباع في العرض.
ساعتها انت بتدفع جزء أصغر من الخصم، والـ Break-even بيقل معاه.

```
Break-even = your part
           ÷ (old margin - your part)
your part  = discount - supplier funding
```

<div dir="rtl">

| المورد بيدفع في الكيس | الـ Break-even |
|---|---|
| 0 ريال | 100% |
| 2 ريال | 33% |
| 3 ريال | 14% |
| 4 ريال (الخصم كله) | 0% |

</div>

الأرز جاب زيادة 25%.
يعني بدعم 2 ريال لسه خسران، ومن 3 ريال وطالع المنتج لوحده بيغطي الـ Break-even.

إزاي تتفاوض على ده: [`../09-promotions/05-promo-roi.md`](../09-promotions/05-promo-roi.md) و [`../11-purchasing/01-negotiation-preparation.md`](../11-purchasing/01-negotiation-preparation.md).

### ب) لو الخصم بيجيب مبيعات في منتجات تانية

زي إنك تخفّض سعر المكرونة، فمبيعات الصلصة تزيد.
دي منتجات مكمّلة لبعض (Complementary): بتتشري مع بعض.

في الأرز: البهارات، السمن، الزيت.
الزيادة دي في المنتجات التانية اسمها الـ Halo: أثر العرض على مبيعات منتجات تانية.

### عشان كده الحكم الصح مش على المنتج لوحده

الـ SKU: المنتج الواحد بحجمه، زي كيس بسمتي 5 كيلو.
الفئة (Category): كل المنتجات اللي الزبون بيشوفها بديلة لبعض، زي كل أنواع الأرز.

بص على ربح الفئة كلها قبل الخصم، وأثناءه، وبعده.
مش على الـ SKU اللي عليه العرض بس.

المثال بالأرقام في [الإضافات](#category-view).

---

<a id="extras"></a>

## 5️⃣ إضافات للي عايز يتعمق

**المحتوى:**
التخزين، الـ Cannibalization، ربح الفئة كلها، الـ KVI، الـ Halo، الأبحاث (Tellis 1988)، وبعدين أدوات: أمثلة تانية، قوالب Excel، Python، حساب الـ E من الداتا، Prompt، غلطات شائعة، وأسئلة.

### التخزين (Stockpiling)

يعني الناس تشتري أكتر من احتياجها وقت العرض وتخزّن في البيت.
فبتشتري أقل في الأسبوعين اللي بعده.

يعني جزء من الزيادة مجرد مبيعات اتسحبت من المستقبل (Pull-forward).

في الأرز: الأسبوع اللي بعد العرض البسمتي باع 900 كيس، واللي بعده 950، بدل 1,000.

### الـ Cannibalization

يعني العرض ياخد مبيعات من منتجات تانية عندك في نفس الفئة.
دي مش مبيعات جديدة، دي مبيعات اتنقلت من رف لرف، وبـ Margin أقل.

في الأرز: أنواع الأرز التانية عندك نزلت من 600 لـ 540 كيس في أسبوع العرض.

<a id="category-view"></a>

### ربح الفئة كلها: قبل وأثناء وبعد

الفئة هنا فيها نوعين:
البسمتي اللي عليه العرض (Margin 8 ريال، و 4 ريال في العرض)، والأرز التاني (Margin 6 ريال، وبيبيع 600 كيس في الأسبوع العادي).

**أسبوع عادي من غير عرض**

```
Basmati:     1,000 × 8 = 8,000
Other rice:    600 × 6 = 3,600
Category:               11,600
```

**أسبوع العرض**

```
Basmati:     1,250 × 4 = 5,000
Other rice:    540 × 6 = 3,240
Category:                8,240
```

**الأسبوع اللي بعده**

```
Basmati:       900 × 8 = 7,200
Other rice:    600 × 6 = 3,600
Category:               10,800
```

**الأسبوع التالت**

```
Basmati:       950 × 8 = 7,600
Other rice:    600 × 6 = 3,600
Category:               11,200
```

**الخلاصة على 3 أسابيع**

<div dir="rtl">

| الفترة | ربح الفئة |
|---|---|
| 3 أسابيع عادية | 34,800 ريال |
| 3 أسابيع فيها العرض | 30,240 ريال |
| الفرق | خسارة 4,560 ريال (13.1%) |

</div>

وتفصيلها:

```
Basmati:    3,100 units, GP 19,800
            vs 3,000 units, GP 24,000
            → +100 units, -4,200 SAR
Other rice: 1,740 units, GP 10,440
            vs 1,800 units, GP 10,800
            → -60 units, -360 SAR
```

**الزيادة الحقيقية في الكمية**

```
Promo week uplift (+25%):   +250
Pull-forward (weeks 2, 3):  -150
Cannibalization:             -60
Net extra bags (category):   +40
```

التقرير قال 250 كيس زيادة.
الفئة كسبت 40 كيس بس، ودفعت خصم 4 ريال على الـ 1,250 كيس كلهم.

**نضيف دعم المورد والمنتجات المكمّلة (3 أسابيع)**

<div dir="rtl">

| الحالة | ربح الفئة مقارنة بـ 34,800 |
|---|---|
| من غير دعم | خسارة 4,560 |
| المورد بيدفع 2 ريال في الكيس | خسارة 2,060 |
| المورد بيدفع 3 ريال في الكيس | خسارة 810 |
| 3 ريال + 900 ريال Margin زيادة في المنتجات المكمّلة | مكسب 90 |
| المورد بيدفع الـ 4 ريال كلهم | مكسب 440 |

</div>

دعم المورد هنا على 1,250 كيس: 2 ريال تساوي 2,500، و 3 ريال تساوي 3,750، و 4 ريال تساوي 5,000.

**تقراها إزاي:**

- بدعم 3 ريال، المنتج لوحده بيعدّي الـ Break-even (محتاج 14% وجاب 25%).
- بس الفئة كلها لسه خسرانة 810 ريال بعد التخزين والـ Cannibalization.
- يعني ممكن العرض ينجح على الـ SKU ويفشل على الفئة.

الـ NIGP: صافي الربح الزيادة من العرض بعد ما تطرح كل الخسارات دي.
الحساب الكامل (NIGP والـ Promo ROI) في [`../09-promotions/05-promo-roi.md`](../09-promotions/05-promo-roi.md).
وخط الأساس والنزول بعد العرض في [`../09-promotions/03-baseline-and-uplift.md`](../09-promotions/03-baseline-and-uplift.md).

### الـ KVI

الـ KVI (Key Value Item): منتج الزبون حافظ سعره وبيحكم بيه على المحل كله، زي الأرز والزيت واللبن.

ممكن تقبل خسارة على KVI لو العرض بيجيب زيارات جديدة للمحل، والسلة بتاعتهم تغطي الخسارة.
جرّبها في فروع وقارنها بفروع تانية، وما تفترضش.
الحساب في [`04-margin-vs-volume.md`](04-margin-vs-volume.md)، الجزء 3.

### الـ Halo

الـ Halo حقيقي بس غالبًا صغير.
احسب بس الـ Margin الزيادة في المنتجات المكمّلة، من بيانات السلة (Basket data).

في المثال فوق، المنتجات المكمّلة قلبت النتيجة لمكسب صغير لأننا قسناها.
ما تفترضش Halo عشان تنقذ عرض خسران.
الطريقة في [`../09-promotions/04-cannibalization-and-halo.md`](../09-promotions/04-cannibalization-and-halo.md).

### الأبحاث: Tellis 1988

فيه دراستين معروفتين جمعوا أرقام الـ E من أبحاث كتير:

<div dir="rtl">

| الدراسة | متوسط الـ E |
|---|---|
| Tellis 1988 (367 رقم) | E = -1.76 |
| Bijmolt, van Heerde & Pieters 2005 (1,851 رقم من 81 دراسة) | E = -2.62 |

</div>

دي متوسطات لكل الدراسات، مش رقم للسعر العادي ورقم للعرض.
استخدمها للتوجيه بس، واحسب دايمًا على الداتا بتاعتك.

### السعر العادي غير العرض

لو نزّلت سعر الأرز بهدوء وعلى طول، ناس قليلة هتاخد بالها.
لو حطيت عليه يافطة حمرا «عرض» لمدة أسبوع، الناس هتجري عليه وكتير منهم هيخزّن.

نفس المنتج ليه رقمين:

```
Quiet cut: price 40 → 39 (-2.5%)
           units 1,000 → 1,025 (+2.5%)
           E = -1.0
Promo tag: price 40 → 36 (-10%)
           units 1,000 → 1,250 (+25%)
           E = -2.5
```

ما تستخدمش الـ E بتاع العرض عشان تحدد السعر العادي.

### المرونة التقاطعية (Cross-price elasticity)

يعني سعر منتج بيأثر على مبيعات منتج تاني قد إيه.

```
Exy = % change in units of X
    ÷ % change in price of Y
```

- لو الرقم موجب: المنتجين بدايل (Substitutes)، بيحلّوا محل بعض.
- لو الرقم سالب: المنتجين مكمّلين (Complements)، بيتشروا مع بعض.
- لو قريب من صفر: مالهمش علاقة ببعض.

```
Substitutes: Oil A 20 → 22 (+10%)
             Oil B 300 → 330 (+10%)
             Exy = 10 ÷ 10 = +1.0
Complements: Pasta 5 → 4 (-20%)
             Sauce 200 → 230 (+15%)
             Exy = 15 ÷ -20 = -0.75
```

### طريقتين لحساب نسبة التغيير

- الطريقة البسيطة: الجديد على القديم ناقص 1. سهلة، بس النتيجة بتختلف حسب الاتجاه.
- طريقة النقطة الوسطى (Midpoint): الفرق على متوسط الرقمين. نفس النتيجة في الاتجاهين، استخدمها لما تقارن نقطتين.

```
Simple:   ΔQ = 1,250 ÷ 1,000 - 1 = +25.0%
          ΔP = 36 ÷ 40 - 1 = -10.0%
          E  = -2.50
Midpoint: ΔQ = 250 ÷ 1,125 = +22.2%
          ΔP = -4 ÷ 38 = -10.5%
          E  = -2.11
```

نفس الداتا، رقمين.
اختار طريقة وامشي عليها.
مثال الأرز بيستخدم البسيطة لأنها نفس اللي في تقرير العرض.

### أرقام استرشادية حسب نوع المحل (افتراضية)

| المنتج | الـ E عادي / عرض |
|---|---|
| أرز بسمتي 5 كيلو | -0.8 to -1.5 / -2.5 to -4 |
| شوكولاتة | -1.5 to -2.5 / -2 to -3 |
| باراسيتامول 24 | -0.3 to -0.8 / -1 to -1.5 |
| كريم مرطب 50 مل | -1.2 to -2 / -2 to -3.5 |
| تلفزيون 55 بوصة | -2 to -4 / -3 to -6 |
| تيشيرت بيسك | -1 to -2 / -2 to -4 |
| دهان 4 لتر | -0.8 to -1.5 / -1.5 to -2.5 |

ليه الأرقام دي كده:

- الأرز: الناس بتخزّن وقت العرض.
- الشوكولاتة: سهل تغيّر الماركة.
- الباراسيتامول: احتياج وثقة في الماركة.
- الكريم المرطب: كمالي وسهل تقارنه.
- التلفزيون: سعر كبير وسهل تقارن أونلاين.
- التيشيرت: قيمته بتقل مع آخر الموسم (والعرض في آخر الموسم).
- الدهان: مرتبط بمشروع وبيتشري على فترات بعيدة.

### أمثلة تانية بالأرقام

**باراسيتامول 24 (صيدلية)**

```
Price: 10 → 11 (+10%)
Units: 500 → 480 (-4%)
E = -4 ÷ 10 = -0.4
Revenue: 5,000 → 5,280
```

مش حساس للسعر، والزيادة جابت فلوس.

**تلفزيون 55 بوصة (إلكترونيات)**

```
Price: 2,000 → 1,800 (-10%)
Units: 50 → 65 (+30%)
E = 30 ÷ -10 = -3
Revenue: 100,000 → 117,000
```

حساس جدًا للسعر.

**كريم مرطب (صيدلية، الأسعار من غير ضريبة)**

```
Price 50, cost 30 → margin 20 (40%)
Discount 10% = 5 → price 45, margin 15
Break-even = 5 ÷ (20 - 5) = 33%
Promo E = -2 → about +20%: 100 → 120
GP: 100 × 20 = 2,000 → 120 × 15 = 1,800
```

خسارة 200 ريال في الأسبوع.

**شاحن موبايل 20W (إلكترونيات، الأسعار من غير ضريبة)**

<div dir="rtl">

| قبل | القيمة |
|---|---|
| السعر | 60 ريال |
| التكلفة | 36 ريال |
| الـ Margin | 24 ريال (40%) |
| المبيعات | 200 |
| الإيراد | 12,000 ريال |
| الـ Gross Profit | 4,800 ريال |

</div>

<div dir="rtl">

| أثناء العرض | القيمة |
|---|---|
| السعر | 51 ريال (خصم 15%) |
| التكلفة | 36 ريال |
| الـ Margin | 15 ريال |
| المبيعات | 290 (زيادة 45%) |
| الإيراد | 14,790 ريال |
| الـ Gross Profit | 4,350 ريال |

</div>

```
Simple E   = 45 ÷ -15 = -3.0
Midpoint:  ΔQ = 90 ÷ 245 = +36.7%
           ΔP = -9 ÷ 55.5 = -16.2%
           E  = -2.27
Break-even = 9 ÷ (24 - 9) = 60%
Needed     = 4,800 ÷ 15 = 320 units
Sold       = 290
```

الدرس: «حساس للسعر» مش معناها «الخصم مربح».
الإيراد زاد 23%، والـ Gross Profit نزل 450 ريال في الأسبوع.

### قالب Excel 1: مراجعة أي Promo قبل ما توقّع

صف لكل عرض.
المدخلات في الأعمدة من A لـ G، والصف 2 فيه مثال الأرز:

<div dir="rtl">

| العمود | المدخل |
|---|---|
| A: Item | Basmati rice 5 kg |
| B: Regular price | 40 |
| C: Unit cost | 32 |
| D: Promo price | 36 |
| E: Supplier funding per unit | 0 |
| F: Units per week before | 1,000 |
| G: Units per week during | 1,250 |

</div>

المعادلات (والنتيجة للأرز):

```
H2 Old margin → 8
=B2-C2

I2 Discount → 4
=B2-D2

J2 Discount % → 10.0%
=I2/B2

K2 Margin during promo → 4
=D2-C2+E2

L2 Break-even uplift → 100.0%
=IF(K2<=0,"Impossible",(I2-E2)/K2)

M2 Actual uplift → 25.0%
=G2/F2-1

N2 E simple → -2.50
=M2/(D2/B2-1)

O2 E midpoint → -2.11
=((G2-F2)/AVERAGE(F2,G2))
 /((D2-B2)/AVERAGE(B2,D2))

P2 GP before → 8,000
=F2*H2

Q2 GP during → 5,000
=G2*K2

R2 GP change % → -37.5%
=Q2/P2-1

S2 Verdict → Loses GP: needs +100%
=IF(K2<=0,"Loses GP: no volume",
 IF(M2>=L2,"Covers break-even",
 "Loses GP: needs +"&TEXT(L2,"0%")))
```

المعادلات اللي على سطرين، اكتبها في Excel على سطر واحد.

حط 2 أو 3 أو 4 في E2 وهتطلعلك أرقام جدول دعم المورد.
ولو عايز توقّع بدل الأرقام الفعلية، حط في G2:

```
=F2*(1+ABS(your_E)*J2)
```

### قالب Excel 2: ربح الفئة، أسبوع العرض وأسبوعين بعده

شيت اسمه `Category`، صف لكل SKU في الفئة.

<div dir="rtl">

| العمود | المحتوى |
|---|---|
| A | SKU |
| B | Margin normal |
| C | Margin on promo |
| D | Baseline units/week |
| E | Promo week units |
| F | Week +1 units |
| G | Week +2 units |

</div>

البيانات:

```
Row 2: Basmati 5 kg
  8 | 4 | 1,000 | 1,250 | 900 | 950
Row 3: Other rice
  6 | 6 |   600 |   540 | 600 | 600
```

المعادلات:

```
H2 GP 3 normal weeks → 24,000
=3*D2*B2

I2 GP 3 weeks with promo → 19,800
=E2*C2+(F2+G2)*B2

J2 Difference → -4,200
=I2-H2

(Row 3: 10,800 / 10,440 / -360)

Category difference → -4,560
=SUM(J2:J3)

Net incremental units → +40
=SUM(E2:G3)-3*SUM(D2:D3)

With supplier funding per unit
=SUM(J2:J3)+E2*funding_per_unit
```

والـ Margin الزيادة في المنتجات المكمّلة ضيفه في سطر لوحده بعد ما تقيسه.

### بالـ Python: نفس الحسابات بالكود

مكتبات Python الأساسية بس.
انسخه في ملف `promo_check.py` وشغّله.

```python
def promo_check(price, cost, promo_price,
                units_before, units_during,
                funding=0.0):
    """One promo on one SKU.
    Money per unit, same basis (ex VAT)."""
    old_margin = price - cost
    discount = price - promo_price
    your_part = discount - funding
    new_margin = old_margin - your_part
    if new_margin > 0:
        break_even = your_part / new_margin
        gp0 = units_before * old_margin
        needed = gp0 / new_margin
    else:
        break_even = needed = float("inf")
    uplift = units_during / units_before - 1
    price_change = promo_price / price - 1
    avg_q = (units_before + units_during) / 2
    avg_p = (price + promo_price) / 2
    mid_q = (units_during - units_before) / avg_q
    mid_p = (promo_price - price) / avg_p
    gp_before = units_before * old_margin
    gp_during = units_during * new_margin
    if uplift >= break_even:
        verdict = "covers break-even on the SKU"
    else:
        verdict = "loses gross profit"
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
        "units_needed": needed,
        "verdict": verdict,
    }


def category_check(skus, funding=0.0,
                   complement_margin=0.0):
    """skus: name -> (margin_normal, margin_promo,
    baseline, [promo wk, wk+1, wk+2]).
    funding applies to the promoted SKU."""
    base = promo = 0.0
    net_units = 0
    for sku in skus.values():
        m_n, m_p, baseline, (w0, w1, w2) = sku
        base += 3 * baseline * m_n
        extra = funding if m_p < m_n else 0.0
        promo += w0 * (m_p + extra)
        promo += (w1 + w2) * m_n
        net_units += w0 + w1 + w2 - 3 * baseline
    promo += complement_margin
    return {"gp_baseline": base,
            "gp_with_promo": promo,
            "difference": promo - base,
            "change": promo / base - 1,
            "net_units": net_units}


if __name__ == "__main__":
    rice = promo_check(price=40, cost=32,
                       promo_price=36,
                       units_before=1000,
                       units_during=1250)
    for k, v in rice.items():
        if isinstance(v, str):
            print(f"{k:18s} {v}")
        else:
            print(f"{k:18s} {v:,.3f}")

    print("\nSupplier funding per bag:")
    for f in (0, 2, 3, 4):
        r = promo_check(40, 32, 36, 1000, 1250,
                        funding=f)
        print(f"  {f} SAR -> break-even "
              f"{r['break_even_uplift']:.0%}")
        print(f"    {r['verdict']}")

    category = {
        "Basmati 5 kg": (8, 4, 1000,
                         [1250, 900, 950]),
        "Other rice": (6, 6, 600,
                       [540, 600, 600]),
    }
    print("\nCategory, promo week + 2 weeks:")
    for f, comp in [(0, 0), (2, 0), (3, 0),
                    (3, 900), (4, 0)]:
        c = category_check(
            category, funding=f,
            complement_margin=comp)
        print(f"  funding {f}, "
              f"complements {comp}:")
        print(f"    {c['gp_baseline']:,.0f} -> "
              f"{c['gp_with_promo']:,.0f} "
              f"({c['difference']:+,.0f}, "
              f"{c['change']:+.1%})")
    print(f"  net units {c['net_units']:+d}")
```

النتيجة:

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
  0 SAR -> break-even 100%
    loses gross profit
  2 SAR -> break-even 33%
    loses gross profit
  3 SAR -> break-even 14%
    covers break-even on the SKU
  4 SAR -> break-even 0%
    covers break-even on the SKU

Category, promo week + 2 weeks:
  funding 0, complements 0:
    34,800 -> 30,240 (-4,560, -13.1%)
  funding 2, complements 0:
    34,800 -> 32,740 (-2,060, -5.9%)
  funding 3, complements 0:
    34,800 -> 33,990 (-810, -2.3%)
  funding 3, complements 900:
    34,800 -> 34,890 (+90, +0.3%)
  funding 4, complements 0:
    34,800 -> 35,240 (+440, +1.3%)
  net units +40
```

### إزاي تحسب الـ E من داتا المحل بتاعك

الفكرة: 52 أسبوع على الأقل، وتفصل أسابيع العروض والمواسم.

**الداتا اللي محتاجها**

<div dir="rtl">

| العمود | ملاحظات |
|---|---|
| Week | 52 أسبوع على الأقل، والأحسن 104 عشان كل موسم يتكرر مرتين |
| Avg net price paid | المبيعات بالريال على عدد الوحدات، كل أسبوع |
| Units | كل أسبوع، ونفس الفروع طول الفترة |
| Promo flag | 1 لو المنتج كان عليه عرض الأسبوع ده |
| Display / feature flag | لو متاح (في Dunnhumby اسمه `causal_data`) |
| Season flags | رمضان، العيد، رجوع المدارس، الجمعة البيضاء، أسبوع المرتبات |

</div>

**الموديل**

الـ Regression: طريقة إحصائية بتطلّع العلاقة بين رقمين وانت بتثبّت باقي العوامل.

```
ln(Units) = a
          + E × ln(Price)
          + b1 × Promo
          + b2 × Display
          + b3 × Ramadan
          + error
```

الرقم اللي قدام `ln(Price)` هو الـ E.
والـ ln على الناحيتين بيخلي الرقم يتقري على طول كـ «كام % في الكمية لكل 1% في السعر».

**شكل الشيت في Excel**

<div dir="rtl">

| العمود | المحتوى |
|---|---|
| A | Week |
| B | Price |
| C | Units |
| D | Promo |
| E | Ramadan |
| F | LN_Price = `=LN(B2)` |
| G | LN_Units = `=LN(C2)` |

</div>

أول صفين كمثال:

```
2025-W01 | 36.0 | 1,250 | 1 | 0
2025-W02 | 40.0 |   900 | 0 | 0
```

المعادلات:

```
Quick E (price only):
=SLOPE(G2:G105,F2:F105)

Fit quality:
=RSQ(G2:G105,F2:F105)

With controls (Excel 365):
=LINEST(G2:G105,
 CHOOSE({1,2,3},F2:F105,D2:D105,E2:E105),
 TRUE,TRUE)

Predicted units at price P:
=EXP(intercept+E*LN(P)+b_promo*promo)
```

الـ standard error: قد إيه الرقم ممكن يبعد عن الحقيقة.
الـ intercept: الرقم الثابت في المعادلة.

الـ LINEST بيطلّع الأرقام بالعكس:
أول رقم رمضان، بعده الـ Promo، بعده الـ LN_Price، وآخر واحد الـ intercept.
الصف التاني فيه الـ standard errors.
لو الرقم على الـ standard error بتاعه أقل من 2، ما تثقش فيه.

**Python (pandas + numpy)**

```python
import numpy as np
import pandas as pd


def estimate_elasticity(df, price_col="price",
                        units_col="units",
                        controls=()):
    """Log-log OLS, one row per week."""
    ok = (df[price_col] > 0) & (df[units_col] > 0)
    d = df[ok].copy()
    cols = [np.ones(len(d)), np.log(d[price_col])]
    cols += [d[c].to_numpy(dtype=float)
             for c in controls]
    X = np.column_stack(cols)
    y = np.log(d[units_col].to_numpy(dtype=float))
    beta, *_ = np.linalg.lstsq(X, y, rcond=None)
    resid = y - X @ beta
    dof = len(y) - X.shape[1]
    sigma2 = resid @ resid / dof
    cov = sigma2 * np.linalg.inv(X.T @ X)
    se = np.sqrt(np.diag(cov))
    names = ["intercept", "elasticity"]
    names += list(controls)
    tss = (y - y.mean()) @ (y - y.mean())
    r2 = 1 - (resid @ resid) / tss
    out = {n: (round(float(b), 3),
               round(float(s), 3))
           for n, b, s in zip(names, beta, se)}
    out["r2"] = round(float(r2), 3)
    return out


# Synthetic check:
# regular price 39-41, promo prices 36 and 34
# true E = -1.8, promo adds 30%
rng = np.random.default_rng(7)
weeks = 104
price = rng.choice([40, 41, 39, 36, 34], weeks)
price = price.astype(float)
promo = (price < 37).astype(int)
ramadan = np.zeros(weeks)
ramadan[[10, 11, 12, 13, 62, 63, 64, 65]] = 1
noise = rng.normal(0, 0.08, weeks)
units = np.exp(10.5 - 1.8 * np.log(price)
               + 0.26 * promo + 0.35 * ramadan
               + noise)
df = pd.DataFrame({"price": price, "units": units,
                   "promo": promo,
                   "ramadan": ramadan})
print(estimate_elasticity(
    df, controls=("promo", "ramadan")))
# -> E about -1.77 (SE 0.28), promo +0.26,
#    ramadan +0.33, r2 0.94
```

لو السعر بيتغير بس في أسابيع العروض، الموديل مش هيقدر يفصل السعر عن العرض.
ساعتها هتطلع رقم واحد للاتنين مع بعض.
ده ينفع لتخطيط العروض، بس ما ينفعش تحدد بيه السعر العادي.

**بالـ SQL: السعر والكمية كل أسبوع لكل منتج (Dunnhumby Complete Journey)**

```sql
-- transaction_data columns:
--   household_key, BASKET_ID, DAY, PRODUCT_ID,
--   QUANTITY, SALES_VALUE, STORE_ID,
--   RETAIL_DISC, TRANS_TIME, WEEK_NO,
--   COUPON_DISC, COUPON_MATCH_DISC
-- Discounts are stored as negative numbers.
SELECT
  t.PRODUCT_ID,
  t.WEEK_NO,
  SUM(t.QUANTITY) AS units,
  SUM(t.SALES_VALUE) AS sales_paid,
  SUM(t.SALES_VALUE)
    / NULLIF(SUM(t.QUANTITY), 0)
    AS avg_price_paid,
  SUM(t.SALES_VALUE - t.RETAIL_DISC
      - t.COUPON_MATCH_DISC)
    / NULLIF(SUM(t.QUANTITY), 0)
    AS avg_shelf_price,
  MAX(CASE WHEN c.display <> '0'
      THEN 1 ELSE 0 END) AS on_display,
  MAX(CASE WHEN c.mailer <> '0'
      THEN 1 ELSE 0 END) AS in_mailer
FROM transaction_data t
LEFT JOIN causal_data c
  ON  c.PRODUCT_ID = t.PRODUCT_ID
  AND c.STORE_ID = t.STORE_ID
  AND c.WEEK_NO = t.WEEK_NO
WHERE t.QUANTITY > 0
GROUP BY t.PRODUCT_ID, t.WEEK_NO;
```

حط النتيجة في `estimate_elasticity()` مع:

```python
controls=("on_display", "in_mailer")
```

**المرونة التقاطعية في عمود زيادة**

ضيف `ln` سعر المنافس أو المنتج البديل كعامل في الموديل.
الرقم اللي قدامه هو المرونة التقاطعية.

مثال: مبيعات أرز العلامة الخاصة (Private label) مع سعر أرز الماركة (National brand).
لو الرقم 0.6 موجب، يبقى زيادة سعر الماركة 10% بتزوّد مبيعات العلامة الخاصة 6%.

**غلطات وانت بتحسب الـ E من الداتا**

- تحسب الـ E من أسبوع عرض واحد: العرض في الرف والنشرة والتخزين بيكبّروا الرقم. استخدم 52 أسبوع على الأقل وثبّت العرض في الرف والنشرة.
- تتجاهل رمضان والعيد وأسبوع المرتبات: زيادة الطلب هتبان كأنها رد فعل على السعر. ضيف عوامل للمواسم، وشوف [`../13-seasonality-gcc/`](../13-seasonality-gcc/).
- تستخدم المبيعات بالريال بدل الكمية: الريال فيه السعر أصلًا، فالرقم هيطلع غلط. استخدم الكمية.
- تخلط فروع اتفتحت أو اتقفلت: الكمية بتتغير بسبب عدد الفروع. استخدم نفس الفروع طول الفترة.
- تعتبر النزول بعد العرض «دوشة»: كده بتكبّر الزيادة الحقيقية. احسب الـ 2 لـ 4 أسابيع بعد العرض لوحدهم ([`../09-promotions/03-baseline-and-uplift.md`](../09-promotions/03-baseline-and-uplift.md)).
- تفترض نفس الـ E عند كل سعر: الـ E غالبًا بتكبر عند حدود الأسعار (من 9.95 لـ 10.50). جرّب عوامل للحدود دي.
- يطلعلك E موجب: غالبًا فيه حاجة تانية حصلت مع السعر (زي إن المنتج نزل فروع أكتر). راجع التوزيع ونفاد المخزون وأخطاء الداتا.
- تستخدم الطريقة البسيطة بدل الـ Midpoint: نفس داتا الأرز بتدي 2.5 أو 2.11 حسب الطريقة. استخدم الـ Midpoint لما تقارن نقطتين.

### تمرين على داتا مفتوحة: Dunnhumby

تحسب الـ E لـ 20 منتج، وتقرر مين ترفع سعره ومين تعمله عروض.

1. حمّل `transaction_data.csv` و `product.csv` و `causal_data.csv`.
2. اختار فئة (`COMMODITY_DESC`) أسعارها بتتغير كتير، زي `SOFT DRINKS` أو `FROZEN PIZZA`.
3. خد أعلى 20 منتج (`PRODUCT_ID`) في الكمية، وشغّل الـ SQL اللي فوق.
4. لكل منتج، شغّل `estimate_elasticity()` مع العرض في الرف والنشرة.
5. شيل المنتجات اللي ليها أقل من 40 أسبوع مبيعات أو أقل من 3 أسعار مختلفة.
6. ارسم الـ E (أفقي) قدام الـ Margin % (رأسي). المنتجات اللي حساسيتها قليلة والـ Margin بتاعها عالي مرشحة لزيادة سعر صغيرة. والحساسة جدًا بـ Margin قليل تنفع للعروض.
7. قارن متوسط الـ E للعلامة الخاصة (`BRAND = 'Private'`) بالماركات (`'National'`). المتوقع إن العلامة الخاصة أقل حساسية لسعرها، بس حساسة لسعر الماركة.

الـ R²: الموديل بيفسّر قد إيه من التغيير في الكمية.

اكتب النتيجة في جدول: المنتج، عدد الأسابيع، الـ E، الـ standard error، الـ R²، الـ Margin %، والقرار (ترفع / تثبّت / عروض بس).

نسخة لمنتجات كتير مرة واحدة: [`../07-data-analysis-and-kpis/analysis/elasticity.md`](../07-data-analysis-and-kpis/analysis/elasticity.md).

### الـ Prompt الجاهز لـ Claude

تديه الداتا الأسبوعية، ويطلعلك الـ E والـ Break-even والقرار لكل SKU.

```
Role: senior retail pricing analyst.
Input: a weekly table with columns
[week, sku, price, units, promo_flag,
display_flag, season_flag, unit_cost].
State whether price and cost include VAT;
if shelf prices include 15% VAT, divide
price by 1.15 first.

Tasks:
1. Data checks: weeks per SKU, distinct
   price points, zero/negative rows,
   stock-out suspects (units = 0 while
   price normal). List problems first.
2. For each SKU with >= 40 weeks and >= 3
   price points, fit
   ln(units) = a + E*ln(price)
     + b1*promo + b2*display + b3*season.
   Report E, standard error, R2.
3. Margin per unit = net price - unit cost.
   For a 10% promo, discount = 10% of net
   price; break-even uplift =
   discount / (margin - discount).
   If supplier funding per unit is given,
   use (discount - funding) instead of
   discount. Expected uplift =
   |promo E| x 10%.
4. Classify each SKU: "raise candidate"
   (|E| < 1 and margin below category
   average), "promo engine" (|E| > 2.5 and
   expected uplift > break-even uplift),
   "hold" otherwise.
5. For promos already run: compare category
   GP for the promo week + 2 weeks after
   vs baseline weeks (count post-promo dip
   and drop in substitute SKUs).
Output: one table (SKU, weeks, E, SE, R2,
margin, break-even uplift, expected uplift
for -10%, class, one-line action), then 3
bullet recommendations. State every
assumption. Do not invent data.
```

نسخة الـ Skill: [`../07-data-analysis-and-kpis/skills/price-elasticity/SKILL.md`](../07-data-analysis-and-kpis/skills/price-elasticity/SKILL.md).

### غلطات بتتكرر كتير

1. تحكم على العرض بالكمية أو الإيراد. الأرز: الكمية زادت 25%، والإيراد زاد 12.5%، والـ Gross Profit نزل 37.5%.
2. ما تحسبش الـ Break-even قبل العرض. الـ 100% كانت معروفة قبل ما يتباع أول كيس.
3. تحكم على الـ SKU لوحده. التقرير قال 250 كيس زيادة، والفئة كسبت 40 بس على 3 أسابيع.
4. تلخبط بين Elastic و Inelastic. أكبر من 1 يعني Elastic، وأقل من 1 يعني Inelastic. والـ 0.6 Inelastic مش «Elastic شوية». و Elastic مش معناها إن الخصم مربح.
5. تستخدم رقم E واحد لكل حاجة. الباراسيتامول غير التلفزيون، والسعر العادي غير العرض لنفس المنتج (الأرز: 1.0 مقابل 2.5).
6. تخلط أساس الأسعار. سعر رف بالضريبة قدام تكلفة من غير ضريبة بيكبّر الـ Margin ويصغّر الـ Break-even.

### حاجات تعملها الأسبوع ده

1. قبل ما توقّع أي عرض، اكتب 3 أرقام: الـ Break-even، والـ E بتاع العروض اللي فاتت للمنتج (من غير رمضان)، والزيادة المتوقعة. لو المتوقع أقل من الـ Break-even، اطلب دعم من المورد أو قول لأ.
2. اطلب دعم المورد بالريال في الكيس، واحسب الـ Break-even على الجزء اللي انت بتدفعه بس.
3. اختار أهم 10 KVIs عندك (أرز، زيت، لبن) وخليهم منافسين في السعر، واشتغل على الـ Margin في الباقي.
4. هات أكبر عرض في الشهر اللي فات واحسبه على الفئة: أسبوع العرض وأسبوعين بعده، ناقص النزول في المنتجات البديلة (قالب Excel 2).
5. دوّر على 3 منتجات حساسيتها أقل من 1 والـ Margin بتاعها أقل من المتوسط (غالبًا أدوية من غير روشتة أو ماركات قليلة الانتشار). جرّب زيادة صغيرة من 3% لـ 5% في كام فرع لمدة 4 أسابيع.

### جمل تفتكر بيها الفكرة

- «أقل من 1 مش فارق معاهم، أكبر من 1 بيعدّوا الريال.»
- «بعت أكتر وكسبت أقل.»
- «قبل الخصم: محتاج زيادة كام % عشان ما أخسرش؟»
- «احكم على الفئة، مش على المنتج.»
- «موجب يبقى بديل، سالب يبقى مكمّل.»

### أسئلة تختبر بيها نفسك

من السهل للصعب.
جاوب الأول، وبعدين بص على الإجابات تحت.

1. منتج الـ E بتاعه سالب 2.2. Elastic ولا Inelastic؟ لو نزّلت السعر 5%، الكمية تتغير قد إيه تقريبًا؟ والإيراد يزيد ولا يقل؟
2. في سوبر ماركت، سعر البن نزل 10%، ومبيعات مبيّض القهوة زادت 4%. المرونة التقاطعية كام؟ بدايل ولا مكمّلين؟
3. زبادي 4 علب سعره نزل من 12 لـ 10 ريال، والمبيعات في الأسبوع زادت من 300 لـ 380. احسب الـ E بطريقة الـ Midpoint.
4. شامبو سعره من غير ضريبة 25 ريال وتكلفته 15 ريال. المورد عايز خصم 15% من غير ما يدفع حاجة. محتاج زيادة كام عشان ما تخسرش؟ ولو الـ E في العروض حوالي سالب 3، توافق؟
5. عرض على زيت عباد الشمس ماركة A، والبيع العادي 600 في الأسبوع. في أسبوع العرض ماركة A باعت 1,050، وماركة B (عندك برضه) نزلت 90 عن العادي. الأسبوعين اللي بعده ماركة A باعت 540 وبعدين 570. الزيادة الحقيقية للفئة كام؟
6. نفس مثال الأرز (السعر 40، التكلفة 32، العرض 36). المورد عرض يدفع 1 ريال في كل كيس في العرض. الـ Break-even الجديد كام؟ والـ 25% تغطيه؟
7. نفس الأرز من غير دعم. سعر العرض يبقى كام عشان الـ Break-even يبقى 25% بس؟

**تمارين حساب زيادة**

8. السعر نزل من 15.00 لـ 13.50 ريال، والكمية زادت من 400 لـ 520. الـ E بطريقة الـ Midpoint كام؟
9. دوا من غير روشتة الـ E بتاعه سالب 0.6 والـ Margin بتاعه 35%. تنزّل السعر 10% عشان تزوّد الكمية؟
10. الـ LINEST طلّعلك رقم للسعر سالب 1.9 والـ standard error بتاعه 1.4. تعمل إيه؟
11. المرونة التقاطعية لأرز العلامة الخاصة مع سعر أرز الماركة 0.8 موجب. مورد الماركة زوّد التكلفة وانت رفعت سعر الرف 8%. إيه اللي هيحصل لمبيعات العلامة الخاصة؟

<details>
<summary><b>الإجابات (اضغط هنا)</b></summary>

**1.** أكبر من 1، يبقى Elastic. الكمية تزيد حوالي 11%، والإيراد يزيد حوالي 5.5%.

```
Units ≈ 2.2 × 5 = +11%
Revenue: 0.95 × 1.11 = 1.055 → about +5.5%
```

**2.** الرقم سالب، يبقى مكمّلين (بيتشروا مع بعض).

```
Exy = +4 ÷ -10 = -0.4
```

**3.**

```
ΔQ = 80 ÷ 340 = +23.5%
ΔP = -2 ÷ 11 = -18.2%
E  = 23.5 ÷ -18.2 = -1.29
```

**4.** محتاج 60%، والـ E المتوقعة تجيب حوالي 45%، يبقى لأ.
وافق بس لو المورد دفع الفرق، أو ربح الفئة (مع المنتجات المكمّلة) بيغطيه.

```
Margin 10, discount 3.75
Break-even = 3.75 ÷ (10 - 3.75) = +60%
Expected   ≈ 3 × 15% = +45%
GP: 100 × 10 = 1,000 → 145 × 6.25 = 906
```

**5.** التقرير هيقول زيادة 75%، بس الحقيقية 270 وحدة على 3 أسابيع.

```
Gross uplift:     +450
Pull-forward:      -60, -30
Cannibalization:   -90
Net = 450 - 60 - 30 - 90 = 270 units
```

**6.** محتاج 60%، والـ 25% ما تغطيهوش.

```
Your part  = 3 SAR
Break-even = 3 ÷ (8 - 3) = 60%
GP during  = 1,250 × 5 = 6,250 vs 8,000
```

**7.** سعر العرض 38.40 ريال (خصم 4%).
بس خصم 4% مش هيجيب 25%: بـ E سالب 2.5 هتجيب حوالي 10%.
يعني منتج بـ Margin عشرين في المية و E سالب 2.5 مفيش خصم لوحده يوصّله للـ Break-even.
محتاج دعم مورد أو سبب على مستوى الفئة ([الجزء 4](#worth-it)).

```
x ÷ (8 - x) = 25%  →  x = 1.6 SAR
Promo price = 38.40 SAR (-4%)
```

**8.**

```
ΔQ = 120 ÷ 460 = 26.1%
ΔP = -1.5 ÷ 14.25 = -10.5%
E  = -2.48
```

**9.** لأ. الزيادة المتوقعة حوالي 6%، والـ Break-even 40%. فكّر في زيادة سعر صغيرة بدل كده.

```
Break-even = 0.10 ÷ (0.35 - 0.10) = 40%
```

**10.** الرقم مش موثوق: الرقم على الـ standard error بتاعه حوالي 1.36، يعني أقل من 2. زوّد عدد الأسابيع أو تنوع الأسعار، أو استخدم رقم على مستوى الفئة.

**11.** تزيد حوالي 6.4%، لو سعر العلامة الخاصة ثابت.

</details>

### المصادر

- Tellis (1988), "The Price Elasticity of Selective Demand: A Meta-Analysis of Econometric Models of Sales", JMR 25(4): https://journals.sagepub.com/doi/10.1177/002224378802500401
- Bijmolt, van Heerde & Pieters (2005): https://doi.org/10.1509/jmkr.42.2.141.62296
- Dunnhumby Complete Journey user guide: https://www.dunnhumby.com/source-files/
- Cross elasticity: https://en.wikipedia.org/wiki/Cross_elasticity_of_demand

---

أنا أحمد فوده، تابعني عشان تعرف كل جديد في إدارة الفئات والتسويق.
