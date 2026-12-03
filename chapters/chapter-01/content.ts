import type { ChapterDefinition } from '../../src/systems/chapterTypes.ts';
import { fmt } from '../../src/systems/chapterTypes.ts';

export const chapter: ChapterDefinition = {
  id: 'chapter-01',
  number: 1,
  part: 'الجزء الأول · أساسيات هندسة الطيران',
  partLabel: 'الجزء الأول · أساسيات هندسة الطيران',
  kicker: 'الفصل الأول · الميكانيكا الأساسية',
  title: 'قوى الطيران الأربع',
  subtitle: 'من أين يأتي الرفع، ولماذا لا تسقط الطائرة، وكيف يحوّل الحلّال هذا السؤال إلى أرقام قابلة للقياس.',
  readingMinutes: 14,
  objectives: [
    'تسمية القوى الأربع المؤثرة في الطائرة أثناء الطيران الحرّ وتحديد اتجاه كل منها في محور الجسم.',
    'كتابة معادلة الرفع بدلالة الضغط الديناميكي والمساحة ومعامل الرفع، وشرح أثر كل متغير.',
    'التمييز بين الوزن والكتلة، وبين القدرة المتاحة والقدرة المطلوبة.',
    'قراءة حالة التوازن الرأسي من فرق الرفع والوزن، وربطها بمعامل الحمل.',
    'استخدام المختبر التفاعلي لتغيير زاوية الهجوم والسرعة والارتفاع وملاحظة أثرها الفوري على اللوحة.',
  ],
  preset: {
    alpha_deg: 2.8,
    altitude_m: 2438.4,
    airspeed_ms: 63.0,
  },
  scene: {
    overlays: { forceVectors: true, axes: false, liftRibbon: true, cgNp: true, vlmPanels: false },
    focus: 'none',
    cameraPreset: 'side',
  },
  blocks: [
    {
      type: 'prose',
      html: '<p>في اللحظة التي تترك فيها الطائرة الأرض، يصبح سؤالها اليومي بسيطاً وقاسياً في الوقت نفسه: <b>كيف تبقى في الهواء؟</b> لا يوجد سرّ واحد، بل أربع قوى تتقاسم الجواب. اثنتان منهما تريدان رفعها إلى الأعلى وإلى الأمام، واثنتان تسحبانها إلى الأسفل وإلى الخلف. الطيران ليس انتصار إحداهن على الأخرى، بل <b>توازن دقيق</b> يُعاد حسابه كل ثانية.</p><p>هذا الفصل يبني المفردات التي ستُستخدم في الكتاب كله. سترى الطائرة في الحظيرة، والقوى مرسومة عليها بأسهم حيّة تتغيّر مع كل حركة للمؤشرات. لن نبدأ من رسوم توضيحية ثابتة، بل من النموذج نفسه: نفس الهندسة، نفس الحلّال، ونفس الأرقام التي تظهر في لوحة النتائج.</p>',
    },
    { type: 'heading', text: 'أربع قوى، ومعادلة واحدة', sub: 'كل ما سيأتي لاحقاً في هذا الكتاب هو تفصيل لواحدة من هذه الأسهم.' },
    {
      type: 'prose',
      html: '<p><b>الوزن</b> هو جذب الأرض للكتلة، واتجاهه دائماً إلى مركز الأرض. <b>الرفع</b> هو القوة الناتجة عن مرور الهواء حول الجناح، واتجاهه عمودي تقريباً على سرعة الهواء النسبية. <b>الدفع</b> ينتج عن المروحة أو المحرك، ويدفع الطائرة إلى الأمام. <b>الكبح</b> هو مقاومة الهواء لكل شيء يتحرك فيه، ويعمل عكس اتجاه الحركة. لاحظ أن الرفع والكبح ليسا «موجودين» في الجناح بشكل سحري: كلاهما نتيجة توزيع ضغط على السطح، وسنفصّلهما في الفصل السادس.</p>',
    },
    {
      type: 'equation',
      block: {
        id: 'eq-lift',
        title: 'قوة الرفع',
        tex: String.raw`L \;=\; q \, S \, C_L \;=\; \tfrac{1}{2}\,\rho\,V^{2}\,S\,C_L`,
        vars: [
          { sym: 'L', name: 'قوة الرفع', unit: 'N' },
          { sym: 'q', name: 'الضغط الديناميكي', unit: 'Pa' },
          { sym: '\\rho', name: 'كثافة الهواء', unit: 'kg/m³' },
          { sym: 'V', name: 'السرعة الحقيقية', unit: 'm/s' },
          { sym: 'S', name: 'مساحة الجناح المرجعية', unit: 'm²' },
          { sym: 'C_L', name: 'معامل الرفع', unit: '—' },
        ],
        note: 'معامل الرفع ليس ثابتاً: يحدده شكل المقطع الجانبي وزاوية الهجوم ورقم رينولدز. الحلّال هنا يحسبه من توزيع الشبيكة الدوامية، لا من منحنى تجريبي جاهز.',
        live: (ctx) => ({
          substitution: String.raw`L = 0.5 \times ${fmt(ctx.output.atmosphere.rho, 4)} \times ${fmt(ctx.flight.airspeed_ms, 1)}^{2} \times ${fmt(ctx.config.area_m2, 2)} \times ${fmt(ctx.output.cl, 4)}`,
          rows: [
            { label: 'الضغط الديناميكي', sym: 'q', value: fmt(ctx.derived.q, 1), unit: 'Pa', accent: 'accent' },
            { label: 'معامل الرفع', sym: 'C_L', value: fmt(ctx.output.cl, 4), unit: '—', accent: 'lift' },
            { label: 'الرفع الكلي', sym: 'L', value: fmt(ctx.output.lift_n, 0), unit: 'N', accent: 'lift' },
          ],
        }),
      },
    },
    {
      type: 'equation',
      block: {
        id: 'eq-weight',
        title: 'الوزن والكتلة',
        tex: String.raw`W \;=\; m\,g \qquad m \;=\; m_{\text{empty}} + m_{\text{payload}} + m_{\text{fuel}}`,
        vars: [
          { sym: 'W', name: 'الوزن', unit: 'N' },
          { sym: 'm', name: 'الكتلة الكلية', unit: 'kg' },
          { sym: 'g', name: 'تسارع الجذب الأرضي', unit: 'm/s²' },
        ],
        note: 'الكتلة خاصية للمادة لا تتغيّر مع الموقع، أما الوزن فيتغيّر مع g. في هذا الكتاب نستخدم g = 9.80665 m/s².',
        live: (ctx) => ({
          substitution: String.raw`W = ${fmt(ctx.output.weights.m_tot_kg, 1)} \times 9.80665`,
          rows: [
            { label: 'الكتلة الفارغة', sym: 'm_{\\text{empty}}', value: fmt(ctx.output.weights.m_empty_kg, 1), unit: 'kg', accent: 'weight' },
            { label: 'الكتلة الكلية', sym: 'm', value: fmt(ctx.output.weights.m_tot_kg, 1), unit: 'kg', accent: 'weight' },
            { label: 'الوزن', sym: 'W', value: fmt(ctx.output.weights.weight_n, 0), unit: 'N', accent: 'weight' },
          ],
        }),
      },
    },
    {
      type: 'equation',
      block: {
        id: 'eq-thrust-drag',
        title: 'الدفع والكبح',
        tex: String.raw`D \;=\; q\,S\,C_D \qquad T_{\text{avail}} \;=\; \frac{\eta\,P_{\text{shaft}}}{V}`,
        vars: [
          { sym: 'D', name: 'قوة الكبح', unit: 'N' },
          { sym: 'C_D', name: 'معامل الكبح الكلي', unit: '—' },
          { sym: 'T_{\\text{avail}}', name: 'الدفع المتاح', unit: 'N' },
          { sym: '\\eta', name: 'كفاءة المروحة', unit: '—' },
          { sym: 'P_{\\text{shaft}}', name: 'قدرة العمود', unit: 'W' },
        ],
        note: 'علاقة الدفع بالقدرة تحتوي V في المقام: عند سرعة منخفضة جداً يصبح الدفع النظري كبيراً، لكن المروحة لا تستطيع تحويل القدرة بكفاءة عند سرعات منخفضة. الحلّال يستخدم الكفاءة الثابتة المدخلة، وهذا أحد حدود النموذج.',
        live: (ctx) => ({
          substitution: String.raw`T_{\text{avail}} = \frac{0.80 \times ${fmt(ctx.output.p_shaft_w, 0)}}{${fmt(ctx.flight.airspeed_ms, 1)}}`,
          rows: [
            { label: 'معامل الكبح الكلي', sym: 'C_D', value: fmt(ctx.output.cd_total, 4), unit: '—', accent: 'drag' },
            { label: 'الكبح', sym: 'D', value: fmt(ctx.output.drag_n, 0), unit: 'N', accent: 'drag' },
            { label: 'الدفع المتاح', sym: 'T', value: fmt(ctx.derived.excessThrustN + ctx.output.drag_n, 0), unit: 'N', accent: 'thrust' },
          ],
        }),
      },
    },
    { type: 'chart', chart: 'forces', title: 'ميزان القوى في اللحظة الحالية', caption: 'كل عمود يُحسب من نفس مصدر الحلّال. حرّك المؤشرات في المختبر وراقب الأعمدة تتحرك مع الطائرة.' },
    { type: 'heading', text: 'التوازن ليس سكوناً', sub: 'الطائرة المستقرة تتحرك، لكن محصلة القوى عليها تقترب من الصفر.' },
    {
      type: 'prose',
      html: '<p>عند الطيران الأفقي المنتظم، نريد أن يكون الرفع مساوياً للوزن، والدفع مساوياً للكبح. لكن «مساوياً» هنا ليست رقماً سحرياً يظهر تلقائياً. الطيار يضبط زاوية الهجوم والسرعة والقدرة، والمصمّم يضبط المساحة والشكل. إذا زاد الوزن ولم يتغيّر شيء آخر، ينخفض الرفع الصافي ويبدأ مسار الطائرة بالانحدار. إذا زادت زاوية الهجوم، يزداد معامل الرفع حتى نقطة الانهيار.</p><p>في وضع الطائرة الحالي، الحلّال لا يفرض التوازن. إنه يحسب الرفع من الهندسة والسرعة، ثم يقارنه بالوزن. الفرق بينهما هو ما تشعر به الطائرة كتسارع رأسي. هذا الفرق هو أيضاً أول مؤشر على أن الإعداد غير متزن.</p>',
    },
    {
      type: 'equation',
      block: {
        id: 'eq-equilibrium',
        title: 'شرط الطيران الأفقي المنتظم',
        tex: String.raw`\sum F_z = L - W = 0 \qquad \sum F_x = T - D = 0`,
        vars: [
          { sym: '\\sum F_z', name: 'محصلة القوى الرأسية', unit: 'N' },
          { sym: '\\sum F_x', name: 'محصلة القوى الأفقية', unit: 'N' },
        ],
        note: 'عند الميلان أو المناورة، يظهر مركّب أفقي للرفع ويصبح الشرط أكثر تعقيداً. سنعود إليه في فصل معامل الحمل والاستقرار.',
        live: (ctx) => ({
          substitution: String.raw`L - W = ${fmt(ctx.output.lift_n, 0)} - ${fmt(ctx.output.weights.weight_n, 0)} = ${fmt(ctx.output.lift_n - ctx.output.weights.weight_n, 0)}\ \text{N}`,
          rows: [
            { label: 'الرفع', sym: 'L', value: fmt(ctx.output.lift_n, 0), unit: 'N', accent: 'lift' },
            { label: 'الوزن', sym: 'W', value: fmt(ctx.output.weights.weight_n, 0), unit: 'N', accent: 'weight' },
            { label: 'الصافي الرأسي', sym: 'L-W', value: fmt(ctx.output.lift_n - ctx.output.weights.weight_n, 0), unit: 'N', accent: 'accent' },
            { label: 'الصافي الأفقي', sym: 'T-D', value: fmt(ctx.derived.excessThrustN, 0), unit: 'N', accent: 'thrust' },
          ],
        }),
      },
    },
    {
      type: 'dialogue',
      scene: 'في حظيرة الصيانة — الساعة 07:40',
      lines: [
        { who: 'م/ حسن حسني', role: 'رئيس المهندسين', text: 'هاني، لا تنظر إلى الأرقام على اللوحة قبل أن تعرف أي قوة تنظر إليها. كل رقم هنا له سهم على الطائرة. إن لم تجد السهم، فأنت تحفظ لا تفهم.', tone: 'chief' },
        { who: 'م/ هاني رمزي', role: 'مهندس مبتدئ', text: 'اللوحة تقول إن الرفع أقل من الوزن بقليل. هل هذا خطأ في الحساب؟', tone: 'junior' },
        { who: 'م/ نيللي كريم', role: 'مهندسة الأيروديناميك', text: 'ليس خطأ. هذا إعداد غير متزن عمداً. الحلّال لا يخترع رفعاً ليطابق الوزن؛ يحسب ما تنتجه الهندسة عند زاوية الهجوم الحالية، ويترك لك مهمة تفسير الفرق.', tone: 'aero' },
        { who: 'م/ حسن حسني', role: 'رئيس المهندسين', text: 'وهذا هو الفرق بين آلة حاسبة وهندسة. الآلة الحاسبة تجيب، والمهندس يسأل: أي إعداد سأغيّره، وما الثمن؟', tone: 'chief' },
        { who: 'طلعت زكريا', role: 'مسؤول البوفيه', text: 'الثمن فنجان قهوة لكل من يجد التوازن قبل الساعة الثامنة.', tone: 'cafe' },
      ],
    },
    { type: 'heading', text: 'غيّر شيئاً واحداً، وراقب الجميع', sub: 'هذا هو جوهر المختبر: كل مؤشر متصل بمصدر حساب واحد.' },
    {
      type: 'lab',
      title: 'ميزان الرفع والوزن',
      intro: 'ابدأ من الحالة الحالية. غيّر زاوية الهجوم أولاً وحدها، ثم السرعة، ثم الارتفاع. لا تصلح أكثر من متغير في الخطوة نفسها حتى تعرف أي قوة تحرّكت.',
      params: [
        { key: 'alpha_deg', label: 'زاوية الهجوم', symbol: 'α', unit: 'deg', min: -4, max: 18, step: 0.1, decimals: 1, hint: 'الزاوية بين وتر الجناح واتجاه الهواء النسبي.' },
        { key: 'airspeed_ms', label: 'السرعة الحقيقية', symbol: 'V', unit: 'm/s', min: 25, max: 95, step: 0.5, decimals: 1 },
        { key: 'altitude_m', label: 'الارتفاع', symbol: 'h', unit: 'm', min: 0, max: 4500, step: 50, decimals: 0, hint: 'كثافة الهواء تنخفض مع الارتفاع، فينخفض الرفع عند نفس السرعة.' },
      ],
      note: 'المؤشرات تُحدَّث عبر الحلّال المشترك. لا توجد نسخة ثانية من معادلة الرفع داخل هذه الصفحة.',
    },
    {
      type: 'results',
      title: 'قراءة اللوحة الآن',
      metrics: [
        { label: 'الرفع', symbol: 'L', unit: 'N', digits: 0, accent: 'lift', value: (c) => c.output.lift_n },
        { label: 'الوزن', symbol: 'W', unit: 'N', digits: 0, accent: 'weight', value: (c) => c.output.weights.weight_n },
        { label: 'نسبة الرفع/الوزن', symbol: 'L/W', digits: 3, accent: 'accent', value: (c) => c.derived.liftToWeight },
        { label: 'معامل الحمل', symbol: 'n', digits: 3, accent: 'accent', value: (c) => c.derived.loadFactor },
        { label: 'معامل الرفع', symbol: 'C_L', digits: 4, accent: 'lift', value: (c) => c.output.cl },
        { label: 'الكبح', symbol: 'D', unit: 'N', digits: 0, accent: 'drag', value: (c) => c.output.drag_n },
        { label: 'الدفع الصافي', symbol: 'T-D', unit: 'N', digits: 0, accent: 'thrust', value: (c) => c.derived.excessThrustN },
        { label: 'كثافة الهواء', symbol: 'ρ', unit: 'kg/m³', digits: 4, value: (c) => c.output.atmosphere.rho },
      ],
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'حدود النموذج التي يجب أن تعرفها',
      html: '<p>الرفع هنا يُحسب من حلّال شبيكة دوامية خطّي. هذا يعني أن الانهيار يُكتشف بحدّ تجريبي على معامل رفع المقطع، لا بمحاكاة فصل الجريان. كذلك لا يُحسب أثر الانضغاطية فوق السرعات الحرجة. حين تصل إلى منطقة الانهيار في الفصل السادس، سترى اللوحة تحذيراً، لكن الأرقام بعد الحد لن تكون فيزياء حقيقية.</p>',
    },
    { type: 'heading', text: 'معامل الحمل: لغة المناورة', sub: 'كم مرة يزيد الرفع على الوزن؟ هذا هو السؤال الذي يحدد حدود الهيكل.' },
    {
      type: 'equation',
      block: {
        id: 'eq-loadfactor',
        title: 'معامل الحمل',
        tex: String.raw`n \;=\; \frac{L}{W} \qquad n_{\text{level}} = 1`,
        vars: [
          { sym: 'n', name: 'معامل الحمل', unit: '—' },
          { sym: 'L', name: 'الرفع الكلي', unit: 'N' },
          { sym: 'W', name: 'الوزن', unit: 'N' },
        ],
        note: 'عند الميلان بزاوية φ في مناورة منسقة: n = 1/cos φ. الحد الأقصى في هذه الطائرة مدخل في إعدادات الهيكل، والحلّال يقارن به.',
        live: (ctx) => ({
          substitution: String.raw`n = \frac{${fmt(ctx.output.lift_n, 0)}}{${fmt(ctx.output.weights.weight_n, 0)}} = ${fmt(ctx.derived.loadFactor, 3)}`,
          rows: [
            { label: 'معامل الحمل الحالي', sym: 'n', value: fmt(ctx.derived.loadFactor, 3), unit: '—', accent: 'accent' },
            { label: 'الحد التصميمي', sym: 'n_{\\max}', value: fmt(ctx.config.ult_load_factor, 2), unit: '—', accent: 'warn' },
            { label: 'حالة الانهيار', sym: 'stall', value: ctx.output.is_stalled ? 'نعم' : 'لا', accent: ctx.output.is_stalled ? 'danger' : 'thrust' },
          ],
        }),
      },
    },
    {
      type: 'steps',
      title: 'كيف يقرأ المهندس هذه اللوحة؟',
      items: [
        'حدّد القوة التي تريد تفسيرها، ثم ابحث عن سهمها على الطائرة. إن لم تجده، لا تثق بالرقم.',
        'قارن الرفع بالوزن. الفرق ليس «خطأ»، بل حالة طيران. صفر يعني توازناً رأسيًا.',
        'قارن الدفع المتاح بالكبح. الفرق يحدد القدرة على التسارع أو الصعود.',
        'راقب معامل الرفع مقابل حدّ الانهيار. الاقتراب من الحد يعني أن زيادة زاوية الهجوم لن تعطي رفعاً أكبر.',
        'غيّر متغيراً واحداً فقط، ثم أعد القراءة. التغيير المتزامن يخفي السبب.',
      ],
    },
    {
      type: 'quiz',
      question: 'طائرة تطير أفقياً بسرعة ثابتة، والرفع يساوي الوزن تماماً. ماذا يحدث إذا زادت الكتلة الكلية دون تغيير السرعة وزاوية الهجوم؟',
      options: [
        'يزداد الرفع تلقائياً ليبقى مساوياً للوزن.',
        'تنخفض نسبة الرفع إلى الوزن وتبدأ الطائرة مسار هبوط أو تحتاج زاوية هجوم أكبر.',
        'تنخفض كثافة الهواء لتعويض الوزن.',
        'لا شيء، لأن الرفع لا يعتمد على الوزن.',
      ],
      answer: 1,
      explain: 'الرفع دالة في الهندسة والسرعة والكثافة وزاوية الهجوم، وليس في الوزن. زيادة الكتلة ترفع الوزن فقط، فيصبح L < W ويظهر تسارع رأسي للأسفل ما لم يزد الطيار زاوية الهجوم أو السرعة.',
    },
    {
      type: 'summary',
      points: [
        'الرفع والوزن والدفع والكبح أربع قوى، لكنها ليست أربع معادلات منفصلة في هذا الكتاب: كلها تُقرأ من حلّال واحد.',
        'الرفع = q S C_L، والضغط الديناميكي q = ½ρV² يتغيّر مع الارتفاع والسرعة.',
        'الوزن = m g؛ الكتلة لا تتغيّر مع الموقع، والوزن يتغيّر.',
        'الطيران الأفقي المنتظم يحتاج L = W و T = D، لكن الحلّال لا يفرض هذا الشرط؛ يعرض الحالة الفعلية.',
        'معامل الحمل n = L/W هو جسر بين الأيروديناميك والهيكل، وحدّه التصميمي مدخل في النموذج.',
      ],
    },
  ],
};
