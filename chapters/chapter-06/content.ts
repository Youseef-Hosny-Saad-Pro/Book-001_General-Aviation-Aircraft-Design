import type { ChapterDefinition } from '../../src/systems/chapterTypes.ts';
import { fmt } from '../../src/systems/chapterTypes.ts';

export const chapter: ChapterDefinition = {
  id: 'chapter-06',
  number: 6,
  part: 'الجزء الثاني · أسس الديناميكا الهوائية',
  partLabel: 'الجزء الثاني · أسس الديناميكا الهوائية',
  kicker: 'الفصل السادس · حدود الرفع',
  title: 'الرفع والانهيار',
  subtitle: 'الرفع يزيد مع زاوية الهجوم... حتى يتوقف. ما يحدث بعد ذلك ليس «رفعاً أكثر»، بل فقداناً مفاجئاً للسيطرة.',
  readingMinutes: 15,
  objectives: [
    'وصف العلاقة الخطية بين معامل الرفع وزاوية الهجوم في المدى غير المنهار.',
    'تعريف معامل الرفع الأقصى ثلاثي الأبعاد وشرح مصادر الهوامش.',
    'حساب سرعة الانهيار عند وزن وكثافة محددين.',
    'التمييز بين انهيار الجذر وانهيار الطرف وأثر التضييق.',
    'قراءة علامة الانهيار في اللوحة وعدم الوثوق بالأرقام بعدها.',
  ],
  preset: {
    alpha_deg: 6.0,
    altitude_m: 1500.0,
    airspeed_ms: 52.0,
  },
  scene: {
    overlays: { forceVectors: true, axes: false, liftRibbon: true, cgNp: true, vlmPanels: false },
    focus: 'wing',
    cameraPreset: 'front',
  },
  blocks: [
    {
      type: 'prose',
      html: '<p>الرفع ليس قوة سحرية تزداد بلا نهاية. كلما زادت زاوية الهجوم، زاد انحراف الهواء نحو الأسفل، وزادت قوة رد الفعل نحو الأعلى. لكن عند زاوية معينة يبدأ الجريان بالانفصال عن السطح العلوي، وينهار الرفع بسرعة. تلك الزاوية ليست عيباً في التصميم؛ إنها حد فيزيائي لكل مقطع جناح.</p><p>هذا الفصل يشرح الحد من ثلاث جهات: منحدر الرفع، ومعامل الرفع الأقصى، وسرعة الانهيار. وسترى أن الحلّال يعرف الحد ويحذّر عنده، لكنه لا يحاكي ما بعد الحد. هذه نقطة صدق مهمة: الأرقام بعد الانهيار ليست فيزياء، بل استمرار خطي لنموذج لم يعد صالحاً.</p>',
    },
    { type: 'heading', text: 'منحدر الرفع: خط مستقيم له نهاية', sub: 'في المدى العملي، C_L يزيد خطياً مع α. الميل يسمى C_Lα.' },
    {
      type: 'equation',
      block: {
        id: 'eq-lift-curve',
        title: 'منحنى الرفع الخطي',
        tex: String.raw`C_L(\alpha) \;=\; C_{L\alpha}\,(\alpha-\alpha_0) \qquad C_{L\alpha}\approx\frac{2\pi\,AR}{AR+2}`,
        vars: [
          { sym: 'C_{L\\alpha}', name: 'ميل منحنى الرفع', unit: '1/rad' },
          { sym: '\\alpha_0', name: 'زاوية الرفع الصفري', unit: 'rad' },
          { sym: 'AR', name: 'الاستطالة', unit: '—' },
        ],
        note: 'المعادلة الثانية تقريبية للجناح الرفيع. الحلّال لا يستخدمها مباشرة؛ يحسب C_L من الشبيكة الدوامية. نعرضها لفهم الاتجاه، لا لتوليد النتيجة.',
        live: (ctx) => ({
          substitution: String.raw`C_L = ${fmt(ctx.output.cl_alpha_per_rad, 3)} \times \left(${fmt((ctx.flight.alpha_deg * Math.PI) / 180, 4)} - \alpha_0\right)`,
          rows: [
            { label: 'زاوية الهجوم', sym: '\\alpha', value: fmt(ctx.flight.alpha_deg, 2), unit: 'deg', accent: 'accent' },
            { label: 'معامل الرفع', sym: 'C_L', value: fmt(ctx.output.cl, 4), unit: '—', accent: 'lift' },
            { label: 'ميل المنحنى', sym: 'C_{L\\alpha}', value: fmt(ctx.output.cl_alpha_per_rad, 3), unit: '1/rad' },
            { label: 'الاستطالة', sym: 'AR', value: fmt(ctx.derived.aspectRatio, 3), unit: '—' },
          ],
        }),
      },
    },
    { type: 'chart', chart: 'dragPolar', title: 'منحنى الرفع والكبح مع زاوية الهجوم', caption: 'النقاط التي تتجاوز الحد تظهر كانهيار. لاحظ أن C_L لا يستمر في الارتفاع بعد الحد في الفيزياء الحقيقية، بينما النموذج الخطي قد يستمر.' },
    { type: 'heading', text: 'معامل الرفع الأقصى: لماذا لا يساوي قيمة المقطع؟', sub: 'الجناح ثلاثي الأبعاد لا يرفع مثل مقطعه ثنائي الأبعاد.' },
    {
      type: 'prose',
      html: '<p>مقطع NACA 2412 قد يصل إلى C_L أقصى يقارب 1.55 في نفق الهواء ثنائي الأبعاد. لكن الجناح الحقيقي ثلاثي الأبعاد له طرفان، وعند الطرفين يتسرّب الهواء من الضغط العالي إلى المنخفض، فينخفض الرفع المحلي. كذلك يبدأ الانهيار عادةً عند الجذر أو الطرف قبل أن يصل المقطع كله إلى حده. لذلك نستخدم معاملاً ثلاثي الأبعاد أقل من قيمة المقطع.</p>',
    },
    {
      type: 'equation',
      block: {
        id: 'eq-clmax',
        title: 'الرفع الأقصى ثلاثي الأبعاد',
        tex: String.raw`C_{L,\max}^{3D} \;=\; 0.9\,C_{l,\max}\cos\Lambda`,
        vars: [
          { sym: 'C_{L,\\max}^{3D}', name: 'أقصى معامل رفع للجناح', unit: '—' },
          { sym: 'C_{l,\\max}', name: 'أقصى معامل رفع للمقطع', unit: '—' },
          { sym: '\\Lambda', name: 'زاوية الكن swept', unit: 'rad' },
        ],
        note: 'المعامل 0.9 هو هامش هندسي تقريبي، وليس نتيجة حلّال. الحلّال يستخدمه كحد إنذار. تغيير C_l,max في الإعدادات يغيّر الحد مباشرة.',
        live: (ctx) => ({
          substitution: String.raw`C_{L,\max}^{3D} = 0.9 \times ${fmt(ctx.config.cl_max_section, 2)} \times \cos(${fmt(ctx.config.sweep_qc_deg, 1)}^{\circ}) = ${fmt(ctx.derived.clMax3d, 3)}`,
          rows: [
            { label: 'أقصى رفع للمقطع', sym: 'C_{l,\\max}', value: fmt(ctx.config.cl_max_section, 2), unit: '—', accent: 'warn' },
            { label: 'أقصى رفع للجناح', sym: 'C_{L,\\max}^{3D}', value: fmt(ctx.derived.clMax3d, 3), unit: '—', accent: 'danger' },
            { label: 'معامل الرفع الحالي', sym: 'C_L', value: fmt(ctx.output.cl, 4), unit: '—', accent: 'lift' },
            { label: 'نسبة الاقتراب', sym: 'C_L/C_{L,\\max}', value: fmt(ctx.output.cl / ctx.derived.clMax3d, 3), unit: '—', accent: 'accent' },
          ],
        }),
      },
    },
    { type: 'heading', text: 'سرعة الانهيار: عندما يصبح الوزن أكبر من قدرة الجناح', sub: 'كلما زاد الوزن أو قلّت الكثافة، احتجت سرعة أعلى لتبقى في الهواء.' },
    {
      type: 'equation',
      block: {
        id: 'eq-vstall',
        title: 'سرعة الانهيار',
        tex: String.raw`V_{\text{stall}} \;=\; \sqrt{\frac{2W}{\rho\,S\,C_{L,\max}^{3D}}}`,
        vars: [
          { sym: 'V_{\\text{stall}}', name: 'سرعة الانهيار', unit: 'm/s' },
          { sym: 'W', name: 'الوزن', unit: 'N' },
          { sym: '\\rho', name: 'كثافة الهواء', unit: 'kg/m³' },
          { sym: 'S', name: 'مساحة الجناح', unit: 'm²' },
        ],
        note: 'هذه سرعة الانهيار في الطيران الأفقي بمعامل حمل 1. عند الميلان، تزداد بمقدار √n. الحلّال يعرض قيمة n=1 فقط.',
        live: (ctx) => ({
          substitution: String.raw`V_{\text{stall}} = \sqrt{\frac{2 \times ${fmt(ctx.output.weights.weight_n, 0)}}{${fmt(ctx.output.atmosphere.rho, 4)} \times ${fmt(ctx.config.area_m2, 2)} \times ${fmt(ctx.derived.clMax3d, 3)}}} = ${fmt(ctx.output.v_stall_ms, 2)}`,
          rows: [
            { label: 'سرعة الانهيار', sym: 'V_{\\text{stall}}', value: fmt(ctx.output.v_stall_ms, 2), unit: 'm/s', accent: 'danger' },
            { label: 'السرعة الحالية', sym: 'V', value: fmt(ctx.flight.airspeed_ms, 2), unit: 'm/s', accent: 'thrust' },
            { label: 'هامش السرعة', sym: 'V-V_{\\text{stall}}', value: fmt(ctx.flight.airspeed_ms - ctx.output.v_stall_ms, 2), unit: 'm/s', accent: ctx.flight.airspeed_ms > ctx.output.v_stall_ms ? 'thrust' : 'danger' },
            { label: 'حالة الانهيار', sym: 'stall', value: ctx.output.is_stalled ? 'نعم' : 'لا', accent: ctx.output.is_stalled ? 'danger' : 'thrust' },
          ],
        }),
      },
    },
    {
      type: 'callout',
      tone: 'danger',
      title: 'ما بعد الحد: لا تثق بالرقم',
      html: '<p>حلّال الشبيكة الدوامية نموذج خطي. عندما يتجاوز C_L الحد المحدد، يرفع الحلّال علامة الانهيار، لكنه لا يوقف الحساب ولا يحاكي الانفصال. الأرقام بعد الحد قد تستمر في الزيادة، وهذا خطأ فيزيائي. في هذا الكتاب نعرض العلامة بوضوح، ونطلب منك عدم استخدام النتائج بعدها.</p>',
    },
    {
      type: 'dialogue',
      scene: 'في نفق الهواء — اختبار مقطع الجناح',
      lines: [
        { who: 'م/ هاني رمزي', role: 'مهندس مبتدئ', text: 'اللوحة تقول إن C_L اقترب من الحد، لكن الرفع ما زال يزيد. أيهما أصدّق؟', tone: 'junior' },
        { who: 'م/ نيللي كريم', role: 'مهندسة الأيروديناميك', text: 'صدّق العلامة، لا الرقم. الحلّال لا يعرف كيف ينفصل الجريان؛ إنه يواصل الحل الخطي حتى لو خرج عن الواقع. الحد هو رسالة توقف، لا نقطة بداية.', tone: 'aero' },
        { who: 'م/ حسن حسني', role: 'رئيس المهندسين', text: 'ولهذا نضع علامة حمراء كبيرة. المهندس الجيد لا يحتاج إلى منع الحساب، بل إلى معرفة متى يتوقف عن تصديقه.', tone: 'chief' },
        { who: 'طلعت زكريا', role: 'مسؤول البوفيه', text: 'أنا توقفت عن تصديق الأرقام منذ أن قالوا إن قهوة اليوم مجانية.', tone: 'cafe' },
      ],
    },
    {
      type: 'lab',
      title: 'اقترب من الحد... ثم توقف',
      intro: 'ارفع α بخطوات 0.5 درجة. سجّل C_L وC_L/C_Lmax عند 6 و10 و14 درجة. في أي نقطة يبدأ التحذير؟',
      params: [
        { key: 'alpha_deg', label: 'زاوية الهجوم', symbol: 'α', unit: 'deg', min: -2, max: 18, step: 0.1, decimals: 1 },
        { key: 'altitude_m', label: 'الارتفاع', symbol: 'h', unit: 'm', min: 0, max: 4000, step: 100, decimals: 0, hint: 'الارتفاع الأعلى يخفض الكثافة ويرفع سرعة الانهيار.' },
        { key: 'cl_max_section', label: 'أقصى رفع للمقطع', symbol: 'C_l,max', unit: '—', min: 1.1, max: 1.9, step: 0.01, decimals: 2 },
      ],
      note: 'غيّر C_l,max وراقب كيف تتحرك سرعة الانهيار والحد. هذا مدخل تصميمي لمقطع الجناح، وليس نتيجة حساب.',
    },
    {
      type: 'results',
      title: 'حدود الرفع الآن',
      metrics: [
        { label: 'معامل الرفع', symbol: 'C_L', digits: 4, accent: 'lift', value: (c) => c.output.cl },
        { label: 'أقصى معامل', symbol: 'C_Lmax', digits: 3, accent: 'danger', value: (c) => c.derived.clMax3d },
        { label: 'نسبة الاقتراب', symbol: 'C_L/C_Lmax', digits: 3, accent: 'warn', value: (c) => c.output.cl / c.derived.clMax3d },
        { label: 'الرفع', symbol: 'L', unit: 'N', digits: 0, accent: 'lift', value: (c) => c.output.lift_n },
        { label: 'سرعة الانهيار', symbol: 'V_stall', unit: 'm/s', digits: 2, accent: 'danger', value: (c) => c.output.v_stall_ms },
        { label: 'هامش السرعة', symbol: 'ΔV', unit: 'm/s', digits: 2, value: (c) => c.flight.airspeed_ms - c.output.v_stall_ms },
        { label: 'حالة الانهيار', value: (c) => (c.output.is_stalled ? 'منهار' : 'آمن'), accent: 'warn' },
        { label: 'معامل الحمل', symbol: 'n', digits: 3, accent: 'accent', value: (c) => c.derived.loadFactor },
      ],
    },
    {
      type: 'quiz',
      question: 'طائرة تزن 11 kN ومساحة جناحها 16 m² وC_Lmax = 1.4 على مستوى البحر. ماذا يحدث لسرعة الانهيار إذا ارتفعت إلى 3,000 m؟',
      options: [
        'تنخفض لأن الهواء أخف.',
        'تبقى ثابتة لأن الوزن لم يتغيّر.',
        'تزداد لأن الكثافة تنخفض، فتحتاج سرعة أعلى لتوليد نفس الرفع.',
        'تصبح صفراً عند تجاوز 3,000 m.',
      ],
      answer: 2,
      explain: 'V_stall يتناسب عكسياً مع √ρ. انخفاض الكثافة يرفع سرعة الانهيار عند نفس الوزن والمساحة وC_Lmax.',
    },
    {
      type: 'summary',
      points: [
        'C_L يزيد خطياً مع α في المدى العملي، والميل C_Lα يعتمد على الاستطالة والهندسة.',
        'C_Lmax ثلاثي الأبعاد أقل من قيمة المقطع، ويُستخدم كحد إنذار.',
        'V_stall يزداد مع الوزن وينخفض مع الكثافة والمساحة وC_Lmax.',
        'الحلّال يضع علامة انهيار لكنه لا يحاكي ما بعد الانفصال؛ الأرقام بعد الحد غير موثوقة.',
        'الاقتراب من الحد ليس خطأً في الحساب، بل حالة طيران يجب إدارتها.',
      ],
    },
  ],
};
