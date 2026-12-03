import type { ChapterDefinition } from '../../src/systems/chapterTypes.ts';
import { fmt } from '../../src/systems/chapterTypes.ts';

export const chapter: ChapterDefinition = {
  id: 'chapter-07',
  number: 7,
  part: 'الجزء الثاني · أسس الديناميكا الهوائية',
  partLabel: 'الجزء الثاني · أسس الديناميكا الهوائية',
  kicker: 'الفصل السابع · مقاومة الهواء',
  title: 'الكبح وقطبية الكبح',
  subtitle: 'الرفع له ثمن. القطب يوضح أن الطيران الاقتصادي ليس عند أقل سرعة، ولا عند أعلى سرعة.',
  readingMinutes: 15,
  objectives: [
    'تفكيك معامل الكبح الكلي إلى طفيلي ومستحث.',
    'شرح مصادر الكبح الطفيلي في هذه الطائرة وترتيبها.',
    'رسم وقراءة قطبية الكبح وربطها بزاوية الهجوم.',
    'حساب شرط أفضل نسبة رفع إلى كبح.',
    'التمييز بين القدرة المطلوبة والمتاحة وتحديد فائض القدرة.',
  ],
  preset: {
    alpha_deg: 4.0,
    altitude_m: 2438.4,
    airspeed_ms: 63.0,
  },
  scene: {
    overlays: { forceVectors: true, axes: false, liftRibbon: true, cgNp: false, vlmPanels: false },
    focus: 'wing',
    cameraPreset: 'side',
  },
  blocks: [
    {
      type: 'prose',
      html: '<p>الكبح هو الضريبة التي يدفعها كل جسم يتحرك في الهواء. لكن ليس كل الكبح متشابهاً. جزء منه يأتي من الاحتكاك والضغط حول الأسطح، ويسمى <b>الكبح الطفيلي</b>؛ لا علاقة له بالرفع، ويزداد مع مربع السرعة. وجزء آخر يأتي من الرفع نفسه، ويسمى <b>الكبح المستحث</b>؛ ينخفض مع زيادة السرعة عند وزن ثابت.</p><p>عندما نجمع الاثنين، نحصل على منحنى على شكل قوس: عند السرعات المنخفضة يسيطر الكبح المستحث، وعند السرعات العالية يسيطر الطفيلي. بينهما نقطة واحدة يكون فيها المجموع أدنى، وهناك تكون أفضل نسبة رفع إلى كبح.</p>',
    },
    { type: 'heading', text: 'معادلة القطب', sub: 'القطب ليس رسماً تجميلياً؛ إنه خلاصة الهندسة في معادلة واحدة.' },
    {
      type: 'equation',
      block: {
        id: 'eq-polar',
        title: 'قطبية الكبح',
        tex: String.raw`C_D \;=\; C_{D0} + \frac{C_L^{2}}{\pi\,e\,AR} \;=\; C_{D0} + k\,C_L^{2}`,
        vars: [
          { sym: 'C_D', name: 'معامل الكبح الكلي', unit: '—' },
          { sym: 'C_{D0}', name: 'الكبح الطفيلي', unit: '—' },
          { sym: 'C_L', name: 'معامل الرفع', unit: '—' },
          { sym: 'e', name: 'كفاءة التوزيع', unit: '—' },
          { sym: 'AR', name: 'الاستطالة', unit: '—' },
          { sym: 'k', name: 'معامل الكبح المستحث', unit: '—' },
        ],
        note: 'الحلّال يستخدم C_Di من الشبيكة الدوامية، وC_D0 من بناء رايمر للمساحات المبلولة. القطب المعروض ليس تركيباً يدوياً، بل نتيجة الحلّال.',
        live: (ctx) => {
          const k = ctx.output.cl !== 0 ? ctx.output.cdi / (ctx.output.cl * ctx.output.cl) : 0;
          return {
            substitution: String.raw`C_D = ${fmt(ctx.output.cd0, 5)} + ${fmt(k, 4)} \times ${fmt(ctx.output.cl, 4)}^{2} = ${fmt(ctx.output.cd_total, 5)}`,
            rows: [
              { label: 'الكبح الطفيلي', sym: 'C_{D0}', value: fmt(ctx.output.cd0, 5), unit: '—', accent: 'drag' },
              { label: 'الكبح المستحث', sym: 'C_{Di}', value: fmt(ctx.output.cdi, 5), unit: '—', accent: 'drag' },
              { label: 'الكبح الكلي', sym: 'C_D', value: fmt(ctx.output.cd_total, 5), unit: '—', accent: 'drag' },
              { label: 'نسبة الرفع للكبح', sym: 'L/D', value: fmt(ctx.output.ld_ratio, 2), unit: '—', accent: 'thrust' },
            ],
          };
        },
      },
    },
    { type: 'chart', chart: 'dragPolar', title: 'قطبية الكبح', caption: 'المحور الأفقي C_D والمحور الرأسي C_L. النقطة الحالية معلّمة. أقل C_D ليس بالضرورة أفضل L/D.' },
    { type: 'heading', text: 'من أين يأتي الكبح الطفيلي؟', sub: 'في طائرة بعجلات ثابتة، قد تفاجئك مساهمة العجلات والتبريد.' },
    {
      type: 'table',
      caption: 'مساهمات مساحة الكبح الثابتة في هذا النموذج (D/q)',
      headers: ['المصدر', 'مساحة الكبح', 'ملاحظة'],
      rows: [
        ['العجلات الثابتة', '0.162 m²', 'تُلغى إذا كانت العجلات قابلة للسحب'],
        ['دعامات الجناح', '0.045 m²', 'دعامات C172S التقليدية'],
        ['التبريد', '0.040 m²', 'تدفق الهواء حول المحرك'],
        ['الأسطح المبلولة', 'محسوبة', 'جسم، جناح، ذيل أفقي، ذيل رأمي'],
        ['الزجاج والقمرة', 'مضمّنة تقريبياً', 'ضمن هامش 7% على الأسطح النظيفة'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'لماذا C_D0 يتغيّر مع السرعة؟',
      html: '<p>في النموذج، C_D0 ليس ثابتاً تماماً. رقم رينولدز يتغيّر مع السرعة والارتفاع، ومعامل الاحتكاك السطحي يعتمد عليه. كذلك يظهر تصحيح ماخ صغير حتى عند السرعات المنخفضة. هذا يجعل القطب أقل «نظافة» من معادلة الكتاب، وهو أقرب إلى الواقع.</p>',
    },
    { type: 'heading', text: 'أفضل نسبة رفع إلى كبح', sub: 'النقطة التي يتحقق فيها أقصى مدى نظري للطائرة المروحية.' },
    {
      type: 'equation',
      block: {
        id: 'eq-ldmax',
        title: 'شرط أفضل L/D',
        tex: String.raw`\left(\frac{L}{D}\right)_{\max}=\frac{1}{2\sqrt{C_{D0}k}} \qquad C_{L}^{*}=\sqrt{\frac{C_{D0}}{k}}`,
        vars: [
          { sym: '(L/D)_{\\max}', name: 'أفضل نسبة رفع لكبح', unit: '—' },
          { sym: 'C_L^{*}', name: 'معامل الرفع عند أفضل L/D', unit: '—' },
          { sym: 'k', name: 'معامل الكبح المستحث', unit: '—' },
        ],
        note: 'عند أفضل L/D يكون الكبح المستحث مساوياً للطفيلي. هذه نتيجة مشتقة من القطب، وليست افتراضاً مستقلاً.',
        live: (ctx) => {
          const k = ctx.output.cl !== 0 ? ctx.output.cdi / (ctx.output.cl * ctx.output.cl) : 0;
          const ldMax = k > 0 ? 1 / (2 * Math.sqrt(ctx.output.cd0 * k)) : 0;
          return {
            substitution: String.raw`C_L^{*}=\sqrt{\frac{${fmt(ctx.output.cd0, 5)}}{${fmt(k, 4)}}} = ${fmt(k > 0 ? Math.sqrt(ctx.output.cd0 / k) : 0, 4)}`,
            rows: [
              { label: 'C_L عند أفضل L/D', sym: 'C_L^{*}', value: fmt(k > 0 ? Math.sqrt(ctx.output.cd0 / k) : 0, 4), unit: '—', accent: 'lift' },
              { label: 'أفضل L/D', sym: '(L/D)_{\\max}', value: fmt(ldMax, 2), unit: '—', accent: 'thrust' },
              { label: 'L/D الحالي', sym: 'L/D', value: fmt(ctx.output.ld_ratio, 2), unit: '—', accent: 'accent' },
              { label: 'نسبة الاقتراب', sym: 'L/D_{\\max}', value: fmt(ldMax > 0 ? ctx.output.ld_ratio / ldMax : 0, 3), unit: '—' },
            ],
          };
        },
      },
    },
    { type: 'chart', chart: 'power', title: 'القدرة المطلوبة والمتاحة', caption: 'الفرق بين المنحنيين هو فائض القدرة. عند تقاطعهما تصبح الطائرة غير قادرة على الحفاظ على الارتفاع.' },
    { type: 'heading', text: 'القدرة: من الكبح إلى المحرك', sub: 'P_req = D·V. القوة وحدها لا تكفي؛ يجب تحويلها إلى قدرة.' },
    {
      type: 'equation',
      block: {
        id: 'eq-power',
        title: 'القدرة المطلوبة',
        tex: String.raw`P_{\text{req}} = D\,V = \tfrac{1}{2}\rho V^{3} S\,C_D \qquad P_{\text{avail}}=\eta\,P_{\text{shaft}}`,
        vars: [
          { sym: 'P_{\\text{req}}', name: 'القدرة المطلوبة', unit: 'W' },
          { sym: 'P_{\\text{avail}}', name: 'القدرة المتاحة', unit: 'W' },
          { sym: '\\eta', name: 'كفاءة المروحة', unit: '—' },
        ],
        note: 'القدرة المطلوبة تتناسب مع V³ عند ثبات C_D، لكن C_D نفسها تتغيّر مع CL. لذلك المنحنى ليس تكعيبياً بسيطاً.',
        live: (ctx) => ({
          substitution: String.raw`P_{\text{req}} = ${fmt(ctx.output.drag_n, 0)} \times ${fmt(ctx.flight.airspeed_ms, 2)} = ${fmt(ctx.output.p_req_w, 0)}\ \text{W}`,
          rows: [
            { label: 'القدرة المطلوبة', sym: 'P_{\\text{req}}', value: fmt(ctx.output.p_req_w / 1000, 2), unit: 'kW', accent: 'drag' },
            { label: 'القدرة المتاحة', sym: 'P_{\\text{avail}}', value: fmt(ctx.output.p_avail_w / 1000, 2), unit: 'kW', accent: 'thrust' },
            { label: 'فائض القدرة', sym: '\\Delta P', value: fmt((ctx.output.p_avail_w - ctx.output.p_req_w) / 1000, 2), unit: 'kW', accent: ctx.output.p_avail_w > ctx.output.p_req_w ? 'thrust' : 'danger' },
            { label: 'معدل الصعود', sym: 'ROC', value: fmt(ctx.output.roc_ms, 2), unit: 'm/s', accent: 'thrust' },
          ],
        }),
      },
    },
    {
      type: 'dialogue',
      scene: 'غرفة الأداء — مراجعة رحلة تدريب',
      lines: [
        { who: 'م/ هاني رمزي', role: 'مهندس مبتدئ', text: 'أقل كبح ممكن يعني أفضل طيران، صحيح؟', tone: 'junior' },
        { who: 'م/ نيللي كريم', role: 'مهندسة الأيروديناميك', text: 'أقل C_D يحدث عند C_L قريب من الصفر، أي عند سرعة عالية جداً وبرفع قليل. لكن الوزن ثابت، فإن لم يرفع الجناح الوزن ستهبط الطائرة. الأفضل هو أقل كبح <b>عند الرفع المطلوب</b>.', tone: 'aero' },
        { who: 'م/ حسن حسني', role: 'رئيس المهندسين', text: 'ولهذا نستخدم L/D لا C_D وحدها. النسبة تجمع ما نريده وما ندفعه في رقم واحد.', tone: 'chief' },
      ],
    },
    {
      type: 'lab',
      title: 'ابحث عن قاع القطب',
      intro: 'غيّر السرعة بخطوات 5 m/s وسجّل L/D. ستجد قمة واضحة. ثم غيّر الاستطالة وأعد البحث: هل تحركت القمة؟',
      params: [
        { key: 'airspeed_ms', label: 'السرعة', symbol: 'V', unit: 'm/s', min: 28, max: 95, step: 0.5, decimals: 1 },
        { key: 'alpha_deg', label: 'زاوية الهجوم', symbol: 'α', unit: 'deg', min: -2, max: 14, step: 0.1, decimals: 1 },
        { key: 'span_m', label: 'الباع', symbol: 'b', unit: 'm', min: 8, max: 14, step: 0.1, decimals: 1 },
      ],
      note: 'لتجربة العجلات القابلة للسحب، استخدم إعدادات الطائرة في الفصل العاشر؛ هنا نركّز على السرعة والزاوية والاستطالة.',
    },
    {
      type: 'results',
      title: 'أداء الكبح الآن',
      metrics: [
        { label: 'C_D0', digits: 5, accent: 'drag', value: (c) => c.output.cd0 },
        { label: 'C_Di', digits: 5, accent: 'drag', value: (c) => c.output.cdi },
        { label: 'C_D', digits: 5, accent: 'drag', value: (c) => c.output.cd_total },
        { label: 'C_L', digits: 4, accent: 'lift', value: (c) => c.output.cl },
        { label: 'L/D', digits: 2, accent: 'thrust', value: (c) => c.output.ld_ratio },
        { label: 'الكبح', symbol: 'D', unit: 'N', digits: 0, accent: 'drag', value: (c) => c.output.drag_n },
        { label: 'القدرة المطلوبة', unit: 'kW', digits: 2, value: (c) => c.output.p_req_w / 1000 },
        { label: 'فائض القدرة', unit: 'kW', digits: 2, accent: 'thrust', value: (c) => (c.output.p_avail_w - c.output.p_req_w) / 1000 },
      ],
    },
    {
      type: 'quiz',
      question: 'طائرة بعجلات ثابتة. إذا أضفنا عجلات قابلة للسحب مع الحفاظ على كل شيء آخر، ماذا يحدث؟',
      options: [
        'ينخفض C_D0 ويزداد L/D عند نفس C_L، لكن يزداد وزن النظام وتعقيده.',
        'ينخفض C_Di لأن العجلات لم تعد تولّد رفعاً.',
        'يزداد C_D0 لأن السحب يضيف كبحاً.',
        'لا يتغيّر شيء لأن العجلات لا تدخل في الحساب.',
      ],
      answer: 0,
      explain: 'العجلات الثابتة تضيف مساحة كبح ثابتة 0.162 m². سحبها يخفض C_D0، فيرتفع L/D عند نفس C_L. لكن نظام السحب يضيف وزناً وميكانيكا وصيانة، وهذه مقايضة.',
    },
    {
      type: 'summary',
      points: [
        'C_D = C_D0 + C_L²/(πeAR): الطفيلي يسيطر عند السرعات العالية، والمستحث عند المنخفضة.',
        'أقل C_D ليس أفضل L/D؛ الأفضل يحدث عندما يتساوى الطفيلي والمستحث.',
        'C_D0 في هذا النموذج يعتمد على رقم رينولدز والمساحات المبلولة ومساحات ثابتة للعجلات والدعامات والتبريد.',
        'P_req = D·V، وفائض القدرة هو ما يحدد معدل الصعود.',
        'العجلات القابلة للسحب تخفض الكبح لكنها تضيف وزناً وتعقيداً.',
      ],
    },
  ],
};
