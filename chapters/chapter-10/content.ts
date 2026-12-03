import type { ChapterDefinition } from '../../src/systems/chapterTypes.ts';
import { fmt } from '../../src/systems/chapterTypes.ts';

export const chapter: ChapterDefinition = {
  id: 'chapter-10',
  number: 10,
  part: 'الجزء الخامس · تطبيقات التصميم',
  partLabel: 'الجزء الخامس · تطبيقات التصميم',
  kicker: 'الفصل العاشر · المشروع الختامي',
  title: 'مشروع التصميم المتكامل',
  subtitle: 'كل ما تعلّمته في تسعة فصول يواجه الآن قيداً واحداً: يجب أن تطير الطائرة، وأن تفعل ذلك ضمن حدودك.',
  readingMinutes: 20,
  objectives: [
    'ترجمة متطلبات رحلة إلى قيود رقمية قابلة للفحص.',
    'استخدام الحلّال لتقييم أثر الحمولة والوقود والهندسة على الأداء.',
    'موازنة الاستطالة والمساحة والقدرة ضمن وزن ثابت.',
    'قراءة لوحة قرار متعددة المقاييس واتخاذ قرار مبرر.',
    'توثيق حدود النموذج قبل تقديم أي توصية.',
  ],
  preset: {
    alpha_deg: 2.8,
    altitude_m: 2438.4,
    airspeed_ms: 63.0,
  },
  scene: {
    overlays: { forceVectors: true, axes: true, liftRibbon: true, cgNp: true, vlmPanels: false },
    focus: 'none',
    cameraPreset: 'perspective',
  },
  blocks: [
    {
      type: 'prose',
      html: '<p>وصلنا إلى نهاية الكتاب، لكن البداية الحقيقية هنا. في الفصول السابقة كان السؤال «ماذا يحدث إذا...؟». في هذا الفصل السؤال مختلف: <b>ماذا يجب أن نفعل لنحقق متطلباً؟</b> هذا هو جوهر التصميم. المتطلب ليس رقماً واحداً، بل مجموعة أرقام متعارضة، ومهمتك أن تجد نقطة توازن مبررة.</p><p>مهمتنا: طائرة تدريب خفيفة بأربعة مقاعد، تعمل من مطار على ارتفاع 2,438 m في يوم حار، ويجب أن تقلع وتهبط بأمان، وتطير 1,000 km على الأقل، وتبقى مستقرة طولياً. لديك الحلّال، وليس لديك مرجع خارجي. القرار لك، لكن التبرير إلزامي.</p>',
    },
    { type: 'heading', text: 'المتطلبات: أرقام يمكن فحصها', sub: 'كل متطلب يجب أن يتحول إلى مقياس في اللوحة، وإلا فهو أمنية.' },
    {
      type: 'table',
      caption: 'متطلبات المشروع والقيم المرجعية',
      headers: ['المتطلب', 'المقياس', 'الحد المطلوب', 'أين تقرأه'],
      rows: [
        ['أمان الانهيار', 'V_stall', '≤ 30 m/s', 'لوحة النتائج'],
        ['هامش الاستقرار', 'SM', 'بين 0.08 و0.20', 'لوحة النتائج'],
        ['كفاءة الكبح', 'L/D عند الرحلة', '≥ 10.0', 'لوحة النتائج'],
        ['القدرة على الصعود', 'ROC', '≥ 3.0 m/s', 'لوحة النتائج'],
        ['المدى', 'Range', '≥ 1,000 km', 'لوحة النتائج'],
        ['هامش القدرة', 'P_avail − P_req', 'موجب', 'لوحة النتائج'],
        ['هامش الرفع', 'C_Lmax − C_L', '≥ 0.25', 'لوحة النتائج'],
      ],
    },
    {
      type: 'equation',
      block: {
        id: 'eq-constraints',
        title: 'القيود في صيغة واحدة',
        tex: String.raw`V_{\text{stall}}=\sqrt{\frac{2W}{\rho S C_{L,\max}}}\le 30 \quad\text{and}\quad 0.08\le SM=\frac{x_{NP}-x_{CG}}{c_{\text{MAC}}}\le 0.20`,
        vars: [
          { sym: 'V_{\text{stall}}', name: 'سرعة الانهيار', unit: 'm/s' },
          { sym: 'SM', name: 'الهامش الساكن', unit: '—' },
          { sym: 'W', name: 'الوزن الكلي', unit: 'N' },
        ],
        note: 'القيود ليست أهدافاً تُحسّن، بل أبواب يجب أن تبقى مغلقة. إن خرج التصميم عن أحدها، فهو غير مقبول حتى لو تحسّنت بقية الأرقام.',
        live: (ctx) => ({
          substitution: String.raw`V_{\text{stall}}=${fmt(ctx.output.v_stall_ms, 2)}\ \text{m/s},\quad SM=${fmt(ctx.output.static_margin, 4)}`,
          rows: [
            { label: 'سرعة الانهيار', sym: 'V_{\text{stall}}', value: fmt(ctx.output.v_stall_ms, 2), unit: 'm/s', accent: ctx.output.v_stall_ms <= 30 ? 'thrust' : 'danger' },
            { label: 'الهامش الساكن', sym: 'SM', value: fmt(ctx.output.static_margin, 4), unit: '—', accent: ctx.output.static_margin >= 0.08 && ctx.output.static_margin <= 0.2 ? 'thrust' : 'danger' },
            { label: 'الوزن الكلي', sym: 'W', value: fmt(ctx.output.weights.weight_n, 0), unit: 'N', accent: 'weight' },
          ],
        }),
      },
    },
    {
      type: 'equation',
      block: {
        id: 'eq-breguet',
        title: 'مدى بريجيه',
        tex: String.raw`R=\frac{\eta}{g\,c_p}\left(\frac{L}{D}\right)\ln\!\left(\frac{W_0}{W_1}\right)`,
        vars: [
          { sym: 'R', name: 'المدى', unit: 'm' },
          { sym: '\eta', name: 'كفاءة المروحة', unit: '—' },
          { sym: 'c_p', name: 'استهلاك الوقود النوعي', unit: 'kg/(W·s)' },
          { sym: 'W_0', name: 'الوزن الابتدائي', unit: 'N' },
          { sym: 'W_1', name: 'الوزن النهائي بعد حرق الوقود المتاح', unit: 'N' },
        ],
        note: 'هذه هي الصيغة المستخدمة فعلياً في الحلّال، مع استبعاد وقود الاحتياط من الكتلة القابلة للحرق. المدى يتناسب مع L/D، وليس مع القدرة.',
        live: (ctx) => {
          const usable = Math.max(0, ctx.config.fuel_mass_kg - ctx.config.reserve_fuel_kg);
          const w1 = Math.max(1, ctx.output.weights.weight_n - usable * 9.80665);
          const ratio = ctx.output.weights.weight_n / w1;
          const propSpecific = ctx.config.prop_efficiency / (9.80665 * ctx.config.bsfc_kg_per_ws);
          return {
            substitution: String.raw`R=\frac{${fmt(ctx.config.prop_efficiency, 2)}}{9.80665\times ${ctx.config.bsfc_kg_per_ws.toExponential(2)}}\times ${fmt(ctx.output.ld_ratio, 2)}\times\ln(${fmt(ratio, 4)})`,
            rows: [
              { label: 'L/D', value: fmt(ctx.output.ld_ratio, 2), unit: '—', accent: 'thrust' },
              { label: 'نسبة الوزن', sym: 'W_0/W_1', value: fmt(ratio, 4), unit: '—', accent: 'weight' },
              { label: 'المدى', sym: 'R', value: fmt(ctx.output.range_km, 0), unit: 'km', accent: 'accent' },
              { label: 'التحمل', sym: 'E', value: fmt(ctx.output.endurance_hr, 2), unit: 'h', accent: 'accent' },
            ],
          };
        },
      },
    },
    { type: 'heading', text: 'ابدأ من الحالة المرجعية', sub: 'لا تصمم من الصفر. قِس أولاً، ثم غيّر بوعي.' },
    {
      type: 'prose',
      html: '<p>الحالة الحالية هي C172S افتراضية عند 2,438 m و63 m/s. قبل أن تلمس أي مؤشر، سجّل قيم المتطلبات السبعة. ستجد أن بعضها محقق وبعضها لا. هذه هي نقطة البداية الطبيعية: التصميم ليس بناء شيء جديد، بل إصلاح ما لا يحقق المتطلب بأقل تدخل ممكن.</p>',
    },
    {
      type: 'lab',
      title: 'لوحة التصميم',
      intro: 'غيّر متغيراً واحداً في كل مرة. سجّل أثر كل تغيير على المتطلبات السبعة. لا تصلح كل شيء دفعة واحدة.',
      params: [
        { key: 'payload_mass_kg', label: 'كتلة الحمولة', symbol: 'm_p', unit: 'kg', min: 150, max: 450, step: 5, decimals: 0 },
        { key: 'fuel_mass_kg', label: 'كتلة الوقود', symbol: 'm_f', unit: 'kg', min: 80, max: 250, step: 5, decimals: 0 },
        { key: 'span_m', label: 'الباع', symbol: 'b', unit: 'm', min: 8, max: 15, step: 0.1, decimals: 1 },
        { key: 'area_m2', label: 'مساحة الجناح', symbol: 'S', unit: 'm²', min: 12, max: 26, step: 0.1, decimals: 1 },
        { key: 'airspeed_ms', label: 'سرعة الرحلة', symbol: 'V', unit: 'm/s', min: 40, max: 80, step: 0.5, decimals: 1 },
        { key: 'x_cg_m', label: 'موقع مركز الثقل', symbol: 'x_CG', unit: 'm', min: 2.2, max: 3.2, step: 0.01, decimals: 2 },
      ],
      note: 'القدرة عند مستوى البحر تُعدّل من إعدادات الطائرة خارج هذه اللوحة، وقيمتها المرجعية 134,226 W. جميع المؤشرات هنا تُعيد حساب الحلّال بالكامل في كل خطوة.',
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'حدود النموذج في هذه المرحلة',
      html: '<p>الحلّال لا يحسب مسافة الإقلاع أو الهبوط، ولا أداء المروحة الحقيقي، ولا الانضغاطية. لذلك لا تستخدم «نجاح» المتطلبات هنا كدليل صلاحية طيران. المتطلبات في هذا المشروع تعليمية، ومهمتها تدريبك على منهجية القرار لا إصدار شهادة.</p>',
    },
    { type: 'chart', chart: 'power', title: 'القدرة المتاحة مقابل المطلوبة', caption: 'المنحنى يوضح أين تصبح الطائرة غير قادرة على الحفاظ على الارتفاع. الهدف هو إبقاء نقطة الرحلة يسار التقاطع.' },
    { type: 'heading', text: 'المقايضات الكبرى', sub: 'لا يوجد قرار مجاني. كل مكسب له ثمن في مكان آخر.' },
    {
      type: 'table',
      caption: 'مصفوفة المقايضات في هذا المشروع',
      headers: ['القرار', 'المكسب', 'الثمن', 'المتطلب المتأثر'],
      rows: [
        ['زيادة الباع', 'L/D أعلى ومدى أفضل', 'وزن وانحناء أكبر', 'الوزن، الاستقرار، التخزين'],
        ['زيادة المساحة', 'V_stall أقل ورفع أكبر', 'كبح طفيلي ووزن أكبر', 'L/D، المدى، القدرة'],
        ['زيادة الوقود', 'مدى أطول', 'وزن إقلاع أعلى وV_stall أعلى', 'الانهيار، الصعود'],
        ['زيادة القدرة', 'صعود أفضل', 'وزن محرك ووقود أكبر', 'المدى، الوزن'],
        ['نقل CG للأمام', 'استقرار أعلى', 'ذيل ينتج رفعاً سالباً أكبر', 'L/D، الحملة'],
      ],
    },
    { type: 'heading', text: 'لوحة القرار', sub: 'سبعة مقاييس، قرار واحد. لا تنظر إلى رقم واحد.' },
    {
      type: 'results',
      title: 'تقييم التصميم الحالي',
      metrics: [
        { label: 'سرعة الانهيار', symbol: 'V_stall', unit: 'm/s', digits: 2, accent: 'danger', value: (c) => c.output.v_stall_ms },
        { label: 'الهامش الساكن', symbol: 'SM', digits: 4, accent: 'accent', value: (c) => c.output.static_margin },
        { label: 'L/D', digits: 2, accent: 'thrust', value: (c) => c.output.ld_ratio },
        { label: 'معدل الصعود', symbol: 'ROC', unit: 'm/s', digits: 2, accent: 'thrust', value: (c) => c.output.roc_ms },
        { label: 'المدى', unit: 'km', digits: 0, accent: 'accent', value: (c) => c.output.range_km },
        { label: 'هامش القدرة', unit: 'kW', digits: 2, accent: 'thrust', value: (c) => (c.output.p_avail_w - c.output.p_req_w) / 1000 },
        { label: 'هامش الرفع', symbol: 'ΔC_L', digits: 3, accent: 'lift', value: (c) => c.derived.clMax3d - c.output.cl },
        { label: 'الوزن الكلي', unit: 'kg', digits: 1, accent: 'weight', value: (c) => c.output.weights.m_tot_kg },
      ],
    },
    {
      type: 'steps',
      title: 'منهجية القرار',
      items: [
        '<b>قِس الحالة المرجعية:</b> سجّل المتطلبات السبعة قبل أي تغيير.',
        '<b>رتّب المخالفات:</b> ابدأ بالمتطلب الذي يهدد السلامة (V_stall ثم SM)، لا بالذي يحسّن الرقم الأجمل.',
        '<b>غيّر متغيراً واحداً:</b> سجّل الأثر على السبعة. إذا حسّن واحداً وأفسد ثلاثة، ارفضه أو ابحث عن بديل.',
        '<b>ابحث عن الحلقة:</b> زيادة الوقود تحسّن المدى لكنها ترفع الوزن وV_stall. أعد الحساب بعد كل إضافة.',
        '<b>وثّق القيود:</b> اذكر أن النموذج خطي، ولا يشمل الانضغاطية أو اللزوجة أو أداء المروحة الحقيقي.',
        '<b>قدّم توصية:</b> ثلاث قيم نهائية، مع تبرير كل قيمة ومخاطرها.',
      ],
    },
    {
      type: 'dialogue',
      scene: 'غرفة الاجتماعات — تقديم التصميم النهائي',
      lines: [
        { who: 'م/ هاني رمزي', role: 'مهندس مبتدئ', text: 'وصلت إلى V_stall = 29.4 m/s ومدى 1,050 km. أعتبر المشروع ناجحاً.', tone: 'junior' },
        { who: 'م/ نيللي كريم', role: 'مهندسة الأيروديناميك', text: 'لكن SM انخفض إلى 0.04، وهذا أقل من الحد. طائرة تطير بعيداً لكنها غير مستقرة ليست نجاحاً؛ إنها خطر مؤجل.', tone: 'aero' },
        { who: 'م/ حسن حسني', role: 'رئيس المهندسين', text: 'التصميم ليس رقمك المفضل. التصميم هو أسوأ رقم في مجموعتك. إن كان أسوأ رقم مقبولاً، فأنت مهندس.', tone: 'chief' },
        { who: 'طلعت زكريا', role: 'مسؤول البوفيه', text: 'وهذا ينطبق على القهوة أيضاً. أسوأ فنجان هو الذي يحدد سمعة المكان.', tone: 'cafe' },
      ],
    },
    {
      type: 'quiz',
      question: 'أضفت وقوداً لزيادة المدى، لكن V_stall تجاوز الحد. ما التصرف الهندسي الأنسب؟',
      options: [
        'تقبل تجاوز V_stall لأن المدى أهم.',
        'تزيد القدرة فقط، فالمشكلة في المحرك.',
        'تعيد الموازنة: تقلل الحمولة أو تزيد المساحة/الرفع الأقصى، ثم تعيد حساب المدى بعد الوزن الجديد.',
        'تحذف متطلب المدى من الجدول.',
      ],
      answer: 2,
      explain: 'زيادة الوقود ترفع الوزن، وV_stall يتناسب مع √W. الحل ليس تجاهل الحد، بل إعادة توزيع الكتلة أو زيادة قدرة الرفع، ثم إعادة حساب المدى بالوزن الجديد لأن المدى نفسه يعتمد على الوزن.',
    },
    {
      type: 'summary',
      points: [
        'التصميم يبدأ بمتطلبات قابلة للقياس، وينتهي بتوصية مبررة لا برقم واحد.',
        'V_stall وSM قيود سلامة؛ لا تُقايض بهما مقابل المدى أو السرعة.',
        'كل زيادة في الوقود أو الحمولة تعيد فتح حساب الوزن والرفع والانهيار.',
        'الحلّال أداة اتجاهات ومقارنات، وليس شهادة صلاحية طيران.',
        'أفضل تصميم هو الذي يكون أسوأ مقياس فيه مقبولاً، لا الذي يكون أفضل مقياس فيه ممتازاً.',
      ],
    },
  ],
};
