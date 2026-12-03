import type { ChapterDefinition } from '../../src/systems/chapterTypes.ts';
import { fmt } from '../../src/systems/chapterTypes.ts';

export const chapter: ChapterDefinition = {
  id: 'chapter-09',
  number: 9,
  part: 'الجزء الرابع · طريقة الشبيكة الدوامية',
  partLabel: 'الجزء الرابع · طريقة الشبيكة الدوامية',
  kicker: 'الفصل التاسع · التوازن الطولي',
  title: 'مركز الثقل والاستقرار',
  subtitle: 'الطائرة المستقرة تعود إلى وضعها بعد اضطراب صغير. السؤال: أين يجب أن يكون مركز الثقل بالنسبة لمركز الضغط؟',
  readingMinutes: 16,
  objectives: [
    'تعريف مركز الثقل ومركز الضغط والفرق بينهما.',
    'حساب الهامش الساكن وربطه بإشارة C_mα.',
    'شرح أثر تحميل الحمولة والوقود على مركز الثقل.',
    'قراءة منحنى العزم وتحديد حد الاستقرار.',
    'التمييز بين الاستقرار والتحكم: طائرة مستقرة جداً قد تكون صعبة المناورة.',
  ],
  preset: {
    alpha_deg: 4.0,
    altitude_m: 2000.0,
    airspeed_ms: 60.0,
  },
  scene: {
    overlays: { forceVectors: true, axes: true, liftRibbon: true, cgNp: true, vlmPanels: false },
    focus: 'fuselage',
    cameraPreset: 'side',
  },
  blocks: [
    {
      type: 'prose',
      html: '<p>الطائرة ليست نقطة. كل قوة تعمل عند نقطة مختلفة، وكل نقطة بعيدة عن مركز الثقل تولّد عزماً. الجناح يرفع عند مركز ضغطه، والذيل يرفع أو يدفع عند ذراعه، والوزن يعمل عند مركز الثقل. إذا لم تتوازن هذه العزوم، تدور الطائرة حول محورها العرضي.</p><p>الاستقرار الطولي هو قدرة الطائرة على العودة إلى زاوية هجومها الأصلية بعد اضطراب. الشرط الأساسي: عندما تزيد زاوية الهجوم، يجب أن ينشأ عزم يخفض الأنف. أي يجب أن يكون C_mα سالباً. وهذا يحدث عندما يقع مركز الثقل أمام مركز الضغط بمسافة كافية.</p>',
    },
    { type: 'heading', text: 'مركزان لا يجوز الخلط بينهما', sub: 'مركز الثقل يحدده التحميل، ومركز الضغط يحدده شكل الطائرة.' },
    {
      type: 'table',
      caption: 'الفرق بين المراكز الثلاثة',
      headers: ['النقطة', 'ما تحددها', 'هل تتغيّر مع التحميل؟', 'الدور'],
      rows: [
        ['مركز الثقل CG', 'توزيع الكتل', 'نعم، مع الحمولة والوقود', 'نقطة عمل الوزن'],
        ['المركز الأيروديناميكي للجناح AC', 'هندسة الجناح', 'لا، تقريباً عند 25% من MAC', 'نقطة ثبات مقطع الجناح'],
        ['مركز الضغط NP', 'الجناح + الذيل', 'يتغيّر قليلاً مع α', 'النقطة التي لا يتغيّر عندها عزم الرفع'],
      ],
    },
    {
      type: 'equation',
      block: {
        id: 'eq-sm',
        title: 'الهامش الساكن',
        tex: String.raw`SM=\frac{x_{NP}-x_{CG}}{c_{\text{MAC}}}`,
        vars: [
          { sym: 'SM', name: 'الهامش الساكن', unit: '—' },
          { sym: 'x_{NP}', name: 'موقع مركز الضغط', unit: 'm' },
          { sym: 'x_{CG}', name: 'موقع مركز الثقل', unit: 'm' },
          { sym: 'c_{\\text{MAC}}', name: 'الوتر المتوسط', unit: 'm' },
        ],
        note: 'SM موجب يعني أن CG أمام NP، أي استقرار طولي. القيم النموذجية للطائرات العامة بين 5% و20% من MAC. القيمة هنا أكبر قليلاً، وهذا مقبول لطائرة تدريب.',
        live: (ctx) => ({
          substitution: String.raw`SM=\frac{${fmt(ctx.output.x_np_m, 3)} - ${fmt(ctx.config.x_cg_m, 3)}}{${fmt(ctx.output.wing.mac, 3)}} = ${fmt(ctx.output.static_margin, 4)}`,
          rows: [
            { label: 'مركز الثقل', sym: 'x_{CG}', value: fmt(ctx.config.x_cg_m, 3), unit: 'm', accent: 'weight' },
            { label: 'مركز الضغط', sym: 'x_{NP}', value: fmt(ctx.output.x_np_m, 3), unit: 'm', accent: 'lift' },
            { label: 'الوتر المتوسط', sym: 'c_{\\text{MAC}}', value: fmt(ctx.output.wing.mac, 3), unit: 'm' },
            { label: 'الهامش الساكن', sym: 'SM', value: fmt(ctx.output.static_margin, 4), unit: '—', accent: ctx.output.static_margin > 0 ? 'thrust' : 'danger' },
          ],
        }),
      },
    },
    {
      type: 'equation',
      block: {
        id: 'eq-cm',
        title: 'معامل العزم وميله',
        tex: String.raw`C_m = C_{m0} + C_L\,\frac{x_{CG}-x_{NP}}{c_{\text{MAC}}} \qquad C_{m\alpha}<0\ \Rightarrow\ \text{stable}`,
        vars: [
          { sym: 'C_m', name: 'معامل عزم الميلان', unit: '—' },
          { sym: 'C_{m0}', name: 'عزم عند رفع صفري', unit: '—' },
          { sym: 'C_{m\\alpha}', name: 'ميل العزم', unit: '1/rad' },
        ],
        note: 'الحلّال يحسب C_mα بفروق محدودة: يحل الشبكة عند α وعند α+10⁻⁴ rad، ثم يشتق الفرق. هذه طريقة رقمية مشروعة، لكنها تعتمد على خطية النموذج.',
        live: (ctx) => ({
          substitution: String.raw`C_m=${fmt(ctx.output.cm, 4)},\quad C_{m\alpha}=${fmt(ctx.output.cm_alpha_per_rad, 4)}\ \text{1/rad}`,
          rows: [
            { label: 'معامل العزم', sym: 'C_m', value: fmt(ctx.output.cm, 4), unit: '—', accent: 'warn' },
            { label: 'ميل العزم', sym: 'C_{m\\alpha}', value: fmt(ctx.output.cm_alpha_per_rad, 4), unit: '1/rad', accent: ctx.output.cm_alpha_per_rad < 0 ? 'thrust' : 'danger' },
            { label: 'الهامش الساكن', sym: 'SM', value: fmt(ctx.output.static_margin, 4), unit: '—', accent: 'accent' },
            { label: 'حالة الاستقرار', value: ctx.output.is_unstable ? 'غير مستقرة' : 'مستقرة', accent: ctx.output.is_unstable ? 'danger' : 'thrust' },
          ],
        }),
      },
    },
    { type: 'chart', chart: 'stability', title: 'عزم الميلان مع زاوية الهجوم', caption: 'الميل السالب يعني استقراراً: زيادة α تولّد عزماً يخفض الأنف. إذا انقلب الميل، انتقل CG خلف NP.' },
    { type: 'heading', text: 'التحميل يغيّر كل شيء', sub: 'طائرة فارغة وطائرة محمّلة ليستا نفس الطائرة من حيث الاستقرار.' },
    {
      type: 'prose',
      html: '<p>مركز الثقل ليس رقماً ثابتاً في اللوحة. إنه محصلة مواقع كل الكتل: الهيكل، المحرك، الحمولة، الوقود. عندما تضع حقيبة في المقعد الخلفي، يتحرك CG إلى الخلف. عندما يستهلك الوقود من خزان في الجناح، قد يتحرك CG قليلاً. وإذا تجاوز CG مركز الضغط، يصبح الهامش الساكن سالباً، وتصبح الطائرة غير مستقرة طولياً: أي اضطراب يزيد بدلاً من أن يخمد.</p>',
    },
    {
      type: 'callout',
      tone: 'danger',
      title: 'حد التحميل الخلفي',
      html: '<p>في الطائرات الحقيقية، الحد الأمامي والخلفي لمركز الثقل مذكوران في دليل الطيران، ويجب احترامهما قبل كل رحلة. الحلّال يعرض SM وC_mα، لكنه لا يعرف حدود التحميل الفعلية للطائرة الأصلية. لا تستخدم هذا الفصل لحساب تحميل رحلة حقيقية.</p>',
    },
    {
      type: 'dialogue',
      scene: 'في الحظيرة — بعد تحميل الأمتعة',
      lines: [
        { who: 'م/ هاني رمزي', role: 'مهندس مبتدئ', text: 'أضفنا 40 kg في المقعد الخلفي، والوزن زاد قليلاً فقط. لماذا الهامش الساكن انخفض بهذا المقدار؟', tone: 'junior' },
        { who: 'م/ نيللي كريم', role: 'مهندسة الأيروديناميك', text: 'لأن العزم يعتمد على المسافة، لا على الكتلة وحدها. 40 kg عند ذراع طويل تحرّك CG أكثر من 100 kg قرب المركز. هذا هو معنى «ذراع العزم».', tone: 'aero' },
        { who: 'م/ حسن حسني', role: 'رئيس المهندسين', text: 'ولهذا نوزّع الحمولة قبل الرحلة، لا بعد الإقلاع. الطائرة لا تسامح في مركز الثقل.', tone: 'chief' },
        { who: 'طلعت زكريا', role: 'مسؤول البوفيه', text: 'أنا أقترح توزيع القهوة بالتساوي على المقاعد. هذا يحل مشكلة الوزن والاستقرار معاً.', tone: 'cafe' },
      ],
    },
    {
      type: 'lab',
      title: 'حرّك مركز الثقل حتى الحد',
      intro: 'غيّر x_CG بخطوات 0.05 m. سجّل SM وC_mα. عند أي قيمة يتحول الميل إلى موجب؟',
      params: [
        { key: 'x_cg_m', label: 'موقع مركز الثقل', symbol: 'x_CG', unit: 'm', min: 2.1, max: 3.3, step: 0.01, decimals: 2 },
        { key: 'payload_mass_kg', label: 'كتلة الحمولة', symbol: 'm_p', unit: 'kg', min: 0, max: 450, step: 5, decimals: 0 },
        { key: 'h_area_m2', label: 'مساحة الذيل الأفقي', symbol: 'S_h', unit: 'm²', min: 2, max: 5, step: 0.05, decimals: 2 },
        { key: 'h_arm_m', label: 'ذراع الذيل', symbol: 'l_h', unit: 'm', min: 3, max: 6, step: 0.05, decimals: 2 },
      ],
      note: 'تغيير مساحة الذيل أو ذراعه يحرّك مركز الضغط، بينما تغيير x_CG يحرّك مركز الثقل. افصل بينهما في التجربة.',
    },
    {
      type: 'results',
      title: 'حالة الاستقرار الآن',
      metrics: [
        { label: 'مركز الثقل', symbol: 'x_CG', unit: 'm', digits: 3, accent: 'weight', value: (c) => c.config.x_cg_m },
        { label: 'مركز الضغط', symbol: 'x_NP', unit: 'm', digits: 3, accent: 'lift', value: (c) => c.output.x_np_m },
        { label: 'الوتر المتوسط', symbol: 'MAC', unit: 'm', digits: 3, value: (c) => c.output.wing.mac },
        { label: 'الهامش الساكن', symbol: 'SM', digits: 4, accent: 'accent', value: (c) => c.output.static_margin },
        { label: 'C_m', digits: 4, accent: 'warn', value: (c) => c.output.cm },
        { label: 'C_mα', unit: '1/rad', digits: 4, accent: 'warn', value: (c) => c.output.cm_alpha_per_rad },
        { label: 'الكتلة الكلية', unit: 'kg', digits: 1, accent: 'weight', value: (c) => c.output.weights.m_tot_kg },
        { label: 'حالة الاستقرار', value: (c) => (c.output.is_unstable ? 'غير مستقرة' : 'مستقرة'), accent: 'thrust' },
      ],
    },
    {
      type: 'quiz',
      question: 'طائرة لها SM = +0.12. أين يقع مركز ثقلها بالنسبة لمركز الضغط؟',
      options: [
        'خلف مركز الضغط بمسافة 12% من MAC.',
        'أمام مركز الضغط بمسافة 12% من MAC.',
        'عند مركز الضغط تماماً.',
        'لا يمكن تحديد العلاقة من SM.',
      ],
      answer: 1,
      explain: 'SM = (x_NP − x_CG)/MAC. القيمة الموجبة تعني x_NP > x_CG، أي أن CG أمام NP. هذه هي الحالة المستقرة.',
    },
    {
      type: 'summary',
      points: [
        'الاستقرار الطولي يحتاج C_mα سالباً، أي CG أمام NP.',
        'SM = (x_NP − x_CG)/MAC، والقيم الموجبة تعني استقراراً.',
        'التحميل يحرّك CG؛ الذيل والجناح يحركان NP. لا تخلط بين المدخلين.',
        'الحلّال يحسب C_mα بفروق محدودة عند α وα+10⁻⁴ rad.',
        'الاستقرار الزائد يقلل المناورة؛ التصميم مقايضة بين الثبات والتحكم.',
      ],
    },
  ],
};
