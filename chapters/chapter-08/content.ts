import type { ChapterDefinition } from '../../src/systems/chapterTypes.ts';
import { fmt } from '../../src/systems/chapterTypes.ts';

export const chapter: ChapterDefinition = {
  id: 'chapter-08',
  number: 8,
  part: 'الجزء الرابع · طريقة الشبيكة الدوامية',
  partLabel: 'الجزء الرابع · طريقة الشبيكة الدوامية',
  kicker: 'الفصل الثامن · داخل الحلّال',
  title: 'طريقة الشبيكة الدوامية',
  subtitle: 'كيف يتحوّل الجناح إلى شبكة من الدوامات، وكيف يحلّ الحاسوب معادلة واحدة بمئة مجهول؟',
  readingMinutes: 18,
  objectives: [
    'شرح فكرة الشبيكة الدوامية: لوحات، دوامات حدية، ودوامات ذيلية.',
    'كتابة شرط عدم النفاذية عند نقاط التجميع.',
    'شرح قانون كوتا-جوكوفسكي ودور الدوران في توليد الرفع.',
    'قراءة تشخيص الشبكة: عدد اللوحات، حجم المصفوفة، والدوران.',
    'تحديد حدود الحلّال الخطي ومتى لا يجوز الاعتماد عليه.',
  ],
  preset: {
    alpha_deg: 4.0,
    altitude_m: 2000.0,
    airspeed_ms: 60.0,
  },
  scene: {
    overlays: { forceVectors: false, axes: true, liftRibbon: true, cgNp: true, vlmPanels: true },
    focus: 'wing',
    cameraPreset: 'perspective',
  },
  blocks: [
    {
      type: 'prose',
      html: '<p>حتى الآن تعاملنا مع الرفع كأنه رقم يخرج من صندوق. في هذا الفصل نفتح الصندوق. الحلّال المستخدم في هذا الكتاب هو <b>شبيكة دوامية</b> من نوع horseshoe VLM: يقسّم الجناح والذيل الأفقي إلى لوحات صغيرة، ويضع في كل لوحة دوامة حدية مع ذيلين حرّين، ثم يطلب من الجريان ألا يعبر سطح اللوحة. النتيجة نظام معادلات خطي كبير، وحلّه يعطينا دوران كل لوحة، ومن الدوران نحسب الرفع والعزم.</p><p>هذه الطريقة ليست محاكاة ديناميكا موائع حسابية كاملة. إنها نموذج خطي سريع ومناسب للمرحلة المفاهيمية، وله حدود واضحة. معرفة الحدود جزء من فهم الطريقة، لا اعتذار عنها.</p>',
    },
    { type: 'heading', text: 'الفكرة في ثلاث خطوات', sub: 'لوحات، شروط حدود، ثم حل مصفوفة.' },
    {
      type: 'steps',
      title: 'كيف تُبنى الشبكة؟',
      items: [
        '<b>التقسيم:</b> الجناح يُقسّم إلى 12 شريطاً على نصف الباع و4 لوحات في الوتر، أي 48 لوحة للجناح. الذيل الأفقي يُقسّم بنفس الطريقة، فيصبح المجموع 96 لوحة.',
        '<b>الدوامة:</b> كل لوحة تحمل دوامة رباعية (horseshoe) تتكوّن من ضلع حدي على خط الوتر الربعي، وذراعين حرّين يمتدان إلى ما لا نهاية في اتجاه الجريان.',
        '<b>نقطة التجميع:</b> عند 75% من وتر اللوحة، نطلب أن تكون السرعة العمودية على اللوحة صفراً. هذا شرط عدم النفاذية.',
        '<b>الحل:</b> تُجمع مساهمات كل دوامة في كل نقطة تجميع، فتتكوّن مصفوفة تأثيرات هوائية AIC. حلّها يعطي شدة الدوران Γ لكل لوحة.',
        '<b>القوى:</b> من Γ نحسب قوة كوتا-جوكوفسكي على كل لوحة، ثم نجمعها للحصول على C_L وC_Di وC_m.',
      ],
    },
    {
      type: 'equation',
      block: {
        id: 'eq-biot',
        title: 'قانون بيو-سافار',
        tex: String.raw`\vec{V}(\vec{r}) = \frac{\Gamma}{4\pi}\int \frac{d\vec{l}\times(\vec{r}-\vec{r}')}{|\vec{r}-\vec{r}'|^{3}}`,
        vars: [
          { sym: '\\vec{V}', name: 'السرعة المستحثة', unit: 'm/s' },
          { sym: '\\Gamma', name: 'شدة الدوران', unit: 'm²/s' },
          { sym: 'd\\vec{l}', name: 'عنصر الدوامة', unit: 'm' },
          { sym: '\\vec{r}', name: 'نقطة القياس', unit: 'm' },
        ],
        note: 'الحلّال يستخدم الصيغة المغلقة لقطعة مستقيمة، ويجمع مساهمة الضلع الحدّي والذراعين الحرّين لكل لوحة. لا يوجد تكامل عددي داخل الحلقة، بل تعبير تحليلي.',
        live: (ctx) => ({
          substitution: String.raw`\Gamma_{\text{root}} \approx ${fmt(ctx.output.cl * ctx.flight.airspeed_ms * ctx.output.wing.c_r * 0.5, 3)}\ \text{m}^{2}/\text{s}`,
          rows: [
            { label: 'معامل الرفع', sym: 'C_L', value: fmt(ctx.output.cl, 4), unit: '—', accent: 'lift' },
            { label: 'السرعة', sym: 'V', value: fmt(ctx.flight.airspeed_ms, 2), unit: 'm/s', accent: 'thrust' },
            { label: 'وتر الجذر', sym: 'c_r', value: fmt(ctx.output.wing.c_r, 3), unit: 'm' },
            { label: 'تقدير الدوران', sym: '\\Gamma', value: fmt(ctx.output.cl * ctx.flight.airspeed_ms * ctx.output.wing.c_r * 0.5, 3), unit: 'm²/s', accent: 'accent' },
          ],
        }),
      },
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'لماذا 96 لوحة؟',
      html: '<p>العدد ليس مقدساً. 12 شريطاً × 4 لوحات × سطحين = 96. زيادة الدقة تزيد حجم المصفوفة تربيعياً: 96 لوحة تعني 9,216 عنصراً، و192 لوحة تعني 36,864 عنصراً. الحلّال الحالي يحلّ مصفوفة 96×96 مرتين (عند α وعند α+δα) باستخدام حذف غاوسي. هذا يفسّر سرعته، ويحدد دقته.</p>',
    },
    { type: 'heading', text: 'شرط عدم النفاذية', sub: 'الهواء لا يعبر السطح. هذه العبارة البسيطة تولّد كل المعادلات.' },
    {
      type: 'equation',
      block: {
        id: 'eq-nopenetration',
        title: 'شرط الحدود عند نقطة التجميع',
        tex: String.raw`\vec{V}_{\infty}\cdot\hat{n}_i + \sum_{j=1}^{N}\Gamma_j\,\vec{v}_{ij}\cdot\hat{n}_i = 0`,
        vars: [
          { sym: '\\vec{V}_{\\infty}', name: 'سرعة الجريان الحر', unit: 'm/s' },
          { sym: '\\hat{n}_i', name: 'عمودي اللوحة i', unit: '—' },
          { sym: '\\Gamma_j', name: 'دوران اللوحة j', unit: 'm²/s' },
          { sym: '\\vec{v}_{ij}', name: 'السرعة المستحثة من j عند i', unit: 'm/s' },
        ],
        note: 'المعادلة تُكتب لكل لوحة، فتنتج N معادلة في N مجهولاً. الحدّ الأيسر الأول هو مساهمة الجريان الحر، والثاني هو مساهمة كل الدوامات.',
        live: (ctx) => ({
          substitution: String.raw`N = 96,\quad \text{حجم المصفوفة} = 96 \times 96`,
          rows: [
            { label: 'عدد اللوحات', sym: 'N', value: '96', accent: 'accent' },
            { label: 'لوحات الجناح', sym: 'N_w', value: '48', accent: 'lift' },
            { label: 'لوحات الذيل', sym: 'N_h', value: '48', accent: 'accent' },
            { label: 'حجم المصفوفة', sym: 'N^2', value: '9,216', accent: 'warn' },
          ],
        }),
      },
    },
    { type: 'chart', chart: 'panelMesh', title: 'خريطة اللوحات والدوران', caption: 'كل خلية لوحة. اللون يعكس شدة الدوران المحسوبة، والنقاط هي نقاط التجميع. حرّك α وراقب كيف يتغيّر التوزيع.' },
    { type: 'heading', text: 'من الدوران إلى الرفع', sub: 'كوتا-جوكوفسكي: الرفع لكل متر = ρ V Γ.' },
    {
      type: 'equation',
      block: {
        id: 'eq-kutta',
        title: 'قانون كوتا-جوكوفسكي',
        tex: String.raw`L' = \rho\,V\,\Gamma \qquad C_L = \frac{2}{V\,S}\sum_{j}\Gamma_j\,\Delta y_j`,
        vars: [
          { sym: "L'", name: 'الرفع لكل متر', unit: 'N/m' },
          { sym: '\\Gamma', name: 'الدوران', unit: 'm²/s' },
          { sym: '\\Delta y_j', name: 'عرض الشريط', unit: 'm' },
        ],
        note: 'في الحلّال، السرعة معيارية (V=1) عند بناء المصفوفة، لذلك تُحسب المعاملات مباشرة. التحويل إلى قوى فعلية يتم بضربها في q والمساحة.',
        live: (ctx) => ({
          substitution: String.raw`C_L = \frac{2}{${fmt(ctx.flight.airspeed_ms, 2)} \times ${fmt(ctx.config.area_m2, 2)}} \sum_j \Gamma_j \Delta y_j = ${fmt(ctx.output.cl, 4)}`,
          rows: [
            { label: 'معامل الرفع', sym: 'C_L', value: fmt(ctx.output.cl, 4), unit: '—', accent: 'lift' },
            { label: 'الكبح المستحث', sym: 'C_{Di}', value: fmt(ctx.output.cdi, 5), unit: '—', accent: 'drag' },
            { label: 'معامل العزم', sym: 'C_m', value: fmt(ctx.output.cm, 4), unit: '—', accent: 'warn' },
            { label: 'ميل الرفع', sym: 'C_{L\\alpha}', value: fmt(ctx.output.cl_alpha_per_rad, 3), unit: '1/rad' },
          ],
        }),
      },
    },
    { type: 'chart', chart: 'liftDistribution', title: 'توزيع الرفع على الباع', caption: 'الشكل البيضاوي هو التوزيع المثالي لجناح غير ملتوٍ. الانحراف عنه يخبرك أين يعمل الجناح أكثر من اللازم.' },
    {
      type: 'dialogue',
      scene: 'غرفة الحوسبة — تشغيل الحلّال',
      lines: [
        { who: 'م/ هاني رمزي', role: 'مهندس مبتدئ', text: 'الحلّال أعطى نتيجة في أجزاء من الثانية. هل هذا يعني أنه دقيق؟', tone: 'junior' },
        { who: 'م/ نيللي كريم', role: 'مهندسة الأيروديناميك', text: 'يعني أنه سريع. الدقة شيء آخر. النموذج خطي، ولا يعرف اللزوجة ولا الانفصال ولا شكل المروحة. قارن نتائجه بمرجع خارجي قبل أن تثق به.', tone: 'aero' },
        { who: 'م/ حسن حسني', role: 'رئيس المهندسين', text: 'وقارنه أيضاً بالفيزياء: هل توزيع الرفع يشبه البيضاوي؟ هل C_mα سالب؟ إن خالف الحدس، ابحث عن الخطأ قبل أن تفرح بالرقم.', tone: 'chief' },
      ],
    },
    {
      type: 'lab',
      title: 'شغّل الشبكة وغيّر الهندسة',
      intro: 'شغّل طبقة اللوحات. غيّر α بين 0 و10 درجات. ثم غيّر الباع ولاحظ عدد اللوحات نفسه مع تغيّر توزيع الدوران.',
      params: [
        { key: 'alpha_deg', label: 'زاوية الهجوم', symbol: 'α', unit: 'deg', min: -2, max: 14, step: 0.1, decimals: 1 },
        { key: 'span_m', label: 'الباع', symbol: 'b', unit: 'm', min: 8, max: 14, step: 0.1, decimals: 1 },
        { key: 'taper_ratio', label: 'نسبة التضييق', symbol: 'λ', unit: '—', min: 0.3, max: 1, step: 0.01, decimals: 2 },
      ],
      note: 'عدد اللوحات ثابت 96 لأن الدقة أفقية ورأسية ثابتة. اللوحات تُعاد توزيعها على الهندسة الجديدة، وليس عددها.',
    },
    {
      type: 'results',
      title: 'تشخيص الشبكة',
      metrics: [
        { label: 'عدد اللوحات', symbol: 'N', digits: 0, accent: 'accent', value: () => 96 },
        { label: 'لوحات الجناح', digits: 0, value: () => 48 },
        { label: 'لوحات الذيل', digits: 0, value: () => 48 },
        { label: 'حجم AIC', digits: 0, accent: 'warn', value: () => 9216 },
        { label: 'C_L', digits: 4, accent: 'lift', value: (c) => c.output.cl },
        { label: 'C_Di', digits: 5, accent: 'drag', value: (c) => c.output.cdi },
        { label: 'C_mα', unit: '1/rad', digits: 4, accent: 'warn', value: (c) => c.output.cm_alpha_per_rad },
        { label: 'x_NP', unit: 'm', digits: 3, accent: 'accent', value: (c) => c.output.x_np_m },
      ],
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'حدود يجب قولها بصراحة',
      html: '<p>الحلّال لا يمثل: لزوجة أو انفصال جريان، انضغاطية، جسم الطائرة، المروحة، أو أسطح التحكم بزواياها. الذيل الأفقي يُنمذج كلوحة أفقية عند z = −0.6 m، والذيل الرأمي غير مشمول في حساب الرفع. الانهيار يُكتشف بحد تجريبي على C_L، وليس بمحاكاة فصل الجريان. هذه حدود النموذج الأصلي، وقد حُفظت كما هي.</p>',
    },
    {
      type: 'quiz',
      question: 'لماذا يحتاج الحلّال إلى حل مصفوفة بدلاً من حساب رفع كل لوحة على حدة؟',
      options: [
        'لأن كل لوحة تؤثر على السرعة عند كل لوحة أخرى، فلا يمكن حسابها بمعزل عن الباقي.',
        'لأن المصفوفة أسرع من الضرب العادي.',
        'لأن الرفع يعتمد على الوزن فقط.',
        'لأن عدد اللوحات كبير جداً ولا يمكن جمعها.',
      ],
      answer: 0,
      explain: 'كل دوامة تستحث سرعة عند كل نقطة تجميع. لذلك ترتبط المعادلات جميعاً، ويجب حل نظام خطي متزامن. هذا هو جوهر AIC.',
    },
    {
      type: 'summary',
      points: [
        'VLM يقسّم السطح إلى لوحات، كل لوحة دوامة horseshoe ونقطة تجميع عند 75% من الوتر.',
        'شرط عدم النفاذية يُنتج نظاماً خطياً N×N؛ هنا 96×96.',
        'حل النظام يعطي الدوران Γ، ومنه نحسب الرفع بقانون كوتا-جوكوفسكي.',
        'توزيع الرفع والكبح المستحث والعزم كلها نواتج لنفس الحل، وليست حسابات منفصلة.',
        'النموذج خطي ولا يمثل اللزوجة أو الانفصال أو الانضغاطية؛ استخدمه للاتجاهات والمقارنات، لا للشهادة النهائية.',
      ],
    },
  ],
};
