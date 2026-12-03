import type { ChapterDefinition } from '../../src/systems/chapterTypes.ts';
import { fmt } from '../../src/systems/chapterTypes.ts';

export const chapter: ChapterDefinition = {
  id: 'chapter-01',
  number: 1,
  part: 'الجزء الأول · أساسيات هندسة الطيران (Aerospace Engineering Fundamentals)',
  partLabel: 'الجزء الأول · أساسيات هندسة الطيران (Aerospace Engineering Fundamentals)',
  kicker: 'الفصل الأول · الميكانيكا الأساسية (Basic Mechanics)',
  title: 'قوى الطيران الأربع (Four Forces of Flight)',
  subtitle: 'من أين يأتي الرفع (Lift)، ولماذا لا تسقط الطائرة، وكيف يحوّل الحلّال (Solver) هذا السؤال إلى أرقام قابلة للقياس.',
  readingMinutes: 14,
  objectives: [
    'تسمية قوى الطيران الأربع (Four Forces of Flight) المؤثرة في الطائرة أثناء الطيران الحرّ وتحديد اتجاه كل منها في محاور الجسم (Body Axes).',
    'كتابة معادلة الرفع (Lift Equation) بدلالة الضغط الديناميكي (Dynamic Pressure) والمساحة المرجعية (Reference Area) ومعامل الرفع (Lift Coefficient)، وشرح أثر كل متغير.',
    'التمييز بين الوزن (Weight) والكتلة (Mass)، وبين القدرة المتاحة (Power Available) والقدرة المطلوبة (Power Required).',
    'قراءة حالة التوازن الرأسي (Vertical Equilibrium) من فرق الرفع والوزن، وربطها بمعامل الحمل (Load Factor).',
    'استخدام المختبر التفاعلي لتغيير زاوية الهجوم (Angle of Attack) والسرعة الحقيقية (True Airspeed) والارتفاع (Altitude) وملاحظة أثرها الفوري على اللوحة.',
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
      html: '<p>في اللحظة التي تترك فيها الطائرة الأرض، يصبح سؤالها اليومي بسيطاً وقاسياً في الوقت نفسه: <b>كيف تبقى في الهواء؟</b> لا يوجد سرّ واحد، بل أربع قوى تتقاسم الجواب. اثنتان منهما تريدان رفعها إلى الأعلى وإلى الأمام، واثنتان تسحبانها إلى الأسفل وإلى الخلف. الطيران ليس انتصار إحداهن على الأخرى، بل <b>توازن دقيق (Equilibrium)</b> يُعاد حسابه كل ثانية.</p><p>هذا الفصل يبني المفردات التي ستُستخدم في الكتاب كله. سترى الطائرة في الحظيرة (Hangar)، والقوى مرسومة عليها بأسهم حيّة تتغيّر مع كل حركة للمؤشرات. لن نبدأ من رسوم توضيحية ثابتة، بل من النموذج نفسه: نفس الهندسة (Geometry)، نفس الحلّال (Solver)، ونفس الأرقام التي تظهر في لوحة النتائج.</p>',
    },
    { type: 'heading', text: 'أربع قوى، ومعادلة واحدة', sub: 'كل ما سيأتي لاحقاً في هذا الكتاب هو تفصيل لواحدة من هذه الأسهم.' },
    {
      type: 'prose',
      html: '<p><b>الوزن (Weight)</b> هو جذب الأرض للكتلة (Mass)، واتجاهه دائماً إلى مركز الأرض. <b>الرفع (Lift)</b> هو القوة الناتجة عن مرور الهواء حول الجناح (Wing)، واتجاهه عمودي تقريباً على سرعة الهواء النسبية (Relative Wind). <b>الدفع (Thrust)</b> ينتج عن المروحة (Propeller) أو المحرك (Engine)، ويدفع الطائرة إلى الأمام. <b>الكبح (Drag)</b> هو مقاومة الهواء لكل شيء يتحرك فيه، ويعمل عكس اتجاه الحركة. لاحظ أن الرفع (Lift) والكبح (Drag) ليسا «موجودين» في الجناح بشكل سحري: كلاهما نتيجة توزيع الضغط (Pressure Distribution) على السطح، وسنفصّلهما في الفصل السادس.</p>',
    },
    {
      type: 'equation',
      block: {
        id: 'eq-lift',
        title: 'قوة الرفع (Lift Force)',
        tex: String.raw`L \;=\; q \, S \, C_L \;=\; \tfrac{1}{2}\,\rho\,V^{2}\,S\,C_L`,
        vars: [
          { sym: 'L', name: 'قوة الرفع (Lift)', unit: 'N' },
          { sym: 'q', name: 'الضغط الديناميكي (Dynamic Pressure)', unit: 'Pa' },
          { sym: '\\rho', name: 'كثافة الهواء (Air Density)', unit: 'kg/m³' },
          { sym: 'V', name: 'السرعة الحقيقية (True Airspeed)', unit: 'm/s' },
          { sym: 'S', name: 'مساحة الجناح المرجعية (Wing Reference Area)', unit: 'm²' },
          { sym: 'C_L', name: 'معامل الرفع (Lift Coefficient)', unit: '—' },
        ],
        note: 'معامل الرفع (Lift Coefficient) ليس ثابتاً: يحدده شكل المقطع الجانبي (Airfoil) وزاوية الهجوم (Angle of Attack) ورقم رينولدز (Reynolds Number). الحلّال (Solver) هنا يحسبه من توزيع الشبيكة الدوامية (Vortex Lattice Method, VLM)، لا من منحنى تجريبي جاهز.',
        live: (ctx) => ({
          substitution: String.raw`L = 0.5 \times ${fmt(ctx.output.atmosphere.rho, 4)} \times ${fmt(ctx.flight.airspeed_ms, 1)}^{2} \times ${fmt(ctx.config.area_m2, 2)} \times ${fmt(ctx.output.cl, 4)}`,
          rows: [
            { label: 'الضغط الديناميكي (Dynamic Pressure)', sym: 'q', value: fmt(ctx.derived.q, 1), unit: 'Pa', accent: 'accent' },
            { label: 'معامل الرفع (Lift Coefficient)', sym: 'C_L', value: fmt(ctx.output.cl, 4), unit: '—', accent: 'lift' },
            { label: 'الرفع الكلي (Total Lift)', sym: 'L', value: fmt(ctx.output.lift_n, 0), unit: 'N', accent: 'lift' },
          ],
        }),
      },
    },
    {
      type: 'equation',
      block: {
        id: 'eq-weight',
        title: 'الوزن والكتلة (Weight & Mass)',
        tex: String.raw`W \;=\; m\,g \qquad m \;=\; m_{\text{empty}} + m_{\text{payload}} + m_{\text{fuel}}`,
        vars: [
          { sym: 'W', name: 'الوزن (Weight)', unit: 'N' },
          { sym: 'm', name: 'الكتلة الكلية (Total Mass)', unit: 'kg' },
          { sym: 'g', name: 'تسارع الجاذبية الأرضية (Gravitational Acceleration)', unit: 'm/s²' },
        ],
        note: 'الكتلة (Mass) خاصية للمادة لا تتغيّر مع الموقع، أما الوزن (Weight) فيتغيّر مع g. في هذا الكتاب نستخدم g = 9.80665 m/s².',
        live: (ctx) => ({
          substitution: String.raw`W = ${fmt(ctx.output.weights.m_tot_kg, 1)} \times 9.80665`,
          rows: [
            { label: 'الكتلة الفارغة (Empty Mass)', sym: 'm_{\\text{empty}}', value: fmt(ctx.output.weights.m_empty_kg, 1), unit: 'kg', accent: 'weight' },
            { label: 'الكتلة الكلية (Total Mass)', sym: 'm', value: fmt(ctx.output.weights.m_tot_kg, 1), unit: 'kg', accent: 'weight' },
            { label: 'الوزن (Weight)', sym: 'W', value: fmt(ctx.output.weights.weight_n, 0), unit: 'N', accent: 'weight' },
          ],
        }),
      },
    },
    {
      type: 'equation',
      block: {
        id: 'eq-thrust-drag',
        title: 'الدفع والكبح (Thrust & Drag)',
        tex: String.raw`D \;=\; q\,S\,C_D \qquad T_{\text{avail}} \;=\; \frac{\eta\,P_{\text{shaft}}}{V}`,
        vars: [
          { sym: 'D', name: 'قوة الكبح (Drag Force)', unit: 'N' },
          { sym: 'C_D', name: 'معامل الكبح الكلي (Total Drag Coefficient)', unit: '—' },
          { sym: 'T_{\\text{avail}}', name: 'الدفع المتاح (Available Thrust)', unit: 'N' },
          { sym: '\\eta', name: 'كفاءة المروحة (Propeller Efficiency)', unit: '—' },
          { sym: 'P_{\\text{shaft}}', name: 'قدرة العمود (Shaft Power)', unit: 'W' },
        ],
        note: 'علاقة الدفع (Thrust) بالقدرة (Power) تحتوي V في المقام: عند سرعة منخفضة جداً يصبح الدفع النظري كبيراً، لكن المروحة (Propeller) لا تستطيع تحويل القدرة بكفاءة عند سرعات منخفضة. الحلّال يستخدم الكفاءة الثابتة المدخلة، وهذا أحد حدود النموذج.',
        live: (ctx) => ({
          substitution: String.raw`T_{\text{avail}} = \frac{0.80 \times ${fmt(ctx.output.p_shaft_w, 0)}}{${fmt(ctx.flight.airspeed_ms, 1)}}`,
          rows: [
            { label: 'معامل الكبح الكلي (Total Drag Coefficient)', sym: 'C_D', value: fmt(ctx.output.cd_total, 4), unit: '—', accent: 'drag' },
            { label: 'الكبح (Drag)', sym: 'D', value: fmt(ctx.output.drag_n, 0), unit: 'N', accent: 'drag' },
            { label: 'الدفع المتاح (Available Thrust)', sym: 'T', value: fmt(ctx.derived.excessThrustN + ctx.output.drag_n, 0), unit: 'N', accent: 'thrust' },
          ],
        }),
      },
    },
    { type: 'chart', chart: 'forces', title: 'ميزان القوى (Force Balance) في اللحظة الحالية', caption: 'كل عمود يُحسب من نفس مصدر الحلّال (Solver). حرّك المؤشرات في المختبر وراقب الأعمدة تتحرك مع الطائرة.' },
    { type: 'heading', text: 'التوازن (Equilibrium) ليس سكوناً', sub: 'الطائرة المستقرة تتحرك، لكن محصلة القوى عليها تقترب من الصفر.' },
    {
      type: 'prose',
      html: '<p>عند الطيران الأفقي المنتظم (Steady Level Flight)، نريد أن يكون الرفع (Lift) مساوياً للوزن (Weight)، والدفع (Thrust) مساوياً للكبح (Drag). لكن «مساوياً» هنا ليست رقماً سحرياً يظهر تلقائياً. الطيار يضبط زاوية الهجوم (Angle of Attack) والسرعة (Airspeed) والقدرة (Power)، والمصمّم يضبط المساحة (Area) والشكل. إذا زاد الوزن ولم يتغيّر شيء آخر، ينخفض الرفع الصافي ويبدأ مسار الطائرة (Flight Path) بالانحدار. إذا زادت زاوية الهجوم (Angle of Attack)، يزداد معامل الرفع (Lift Coefficient) حتى نقطة الانهيار (Stall Point).</p><p>في وضع الطائرة الحالي، الحلّال (Solver) لا يفرض التوازن (Trim). إنه يحسب الرفع من الهندسة والسرعة، ثم يقارنه بالوزن. الفرق بينهما هو ما تشعر به الطائرة كتسارع رأسي (Vertical Acceleration). هذا الفرق هو أيضاً أول مؤشر على أن الإعداد غير متزن.</p>',
    },
    {
      type: 'equation',
      block: {
        id: 'eq-equilibrium',
        title: 'شرط الطيران الأفقي المنتظم (Steady Level Flight Condition)',
        tex: String.raw`\sum F_z = L - W = 0 \qquad \sum F_x = T - D = 0`,
        vars: [
          { sym: '\\sum F_z', name: 'محصلة القوى الرأسية (Net Vertical Force)', unit: 'N' },
          { sym: '\\sum F_x', name: 'محصلة القوى الأفقية (Net Horizontal Force)', unit: 'N' },
        ],
        note: 'عند الميلان الجانبي (Bank) أو المناورة (Maneuver)، يظهر مركّب أفقي للرفع ويصبح الشرط أكثر تعقيداً. سنعود إليه في فصل معامل الحمل (Load Factor) والاستقرار (Stability).',
        live: (ctx) => ({
          substitution: String.raw`L - W = ${fmt(ctx.output.lift_n, 0)} - ${fmt(ctx.output.weights.weight_n, 0)} = ${fmt(ctx.output.lift_n - ctx.output.weights.weight_n, 0)}\ \text{N}`,
          rows: [
            { label: 'الرفع (Lift)', sym: 'L', value: fmt(ctx.output.lift_n, 0), unit: 'N', accent: 'lift' },
            { label: 'الوزن (Weight)', sym: 'W', value: fmt(ctx.output.weights.weight_n, 0), unit: 'N', accent: 'weight' },
            { label: 'الصافي الرأسي (Net Vertical)', sym: 'L-W', value: fmt(ctx.output.lift_n - ctx.output.weights.weight_n, 0), unit: 'N', accent: 'accent' },
            { label: 'الصافي الأفقي (Excess Thrust)', sym: 'T-D', value: fmt(ctx.derived.excessThrustN, 0), unit: 'N', accent: 'thrust' },
          ],
        }),
      },
    },
    {
      type: 'dialogue',
      scene: 'في حظيرة الصيانة (Maintenance Hangar) — الساعة 07:40',
      lines: [
        { who: 'م/ حسن حسني', role: 'رئيس المهندسين (Chief Engineer)', text: 'هاني، لا تنظر إلى الأرقام على اللوحة قبل أن تعرف أي قوة تنظر إليها. كل رقم هنا له سهم على الطائرة. إن لم تجد السهم، فأنت تحفظ لا تفهم.', tone: 'chief' },
        { who: 'م/ هاني رمزي', role: 'مهندس مبتدئ (Junior Engineer)', text: 'اللوحة تقول إن الرفع (Lift) أقل من الوزن (Weight) بقليل. هل هذا خطأ في الحساب؟', tone: 'junior' },
        { who: 'م/ نيللي كريم', role: 'مهندسة الديناميكا الهوائية (Aerodynamics Engineer)', text: 'ليس خطأ. هذا إعداد غير متزن (Untrimmed) عمداً. الحلّال (Solver) لا يخترع رفعاً ليطابق الوزن؛ يحسب ما تنتجه الهندسة عند زاوية الهجوم (Angle of Attack) الحالية، ويترك لك مهمة تفسير الفرق.', tone: 'aero' },
        { who: 'م/ حسن حسني', role: 'رئيس المهندسين (Chief Engineer)', text: 'وهذا هو الفرق بين آلة حاسبة وهندسة. الآلة الحاسبة تجيب، والمهندس يسأل: أي إعداد سأغيّره، وما الثمن؟', tone: 'chief' },
        { who: 'طلعت زكريا', role: 'مسؤول البوفيه', text: 'الثمن فنجان قهوة لكل من يجد التوازن قبل الساعة الثامنة.', tone: 'cafe' },
      ],
    },
    { type: 'heading', text: 'غيّر شيئاً واحداً، وراقب الجميع', sub: 'هذا هو جوهر المختبر: كل مؤشر متصل بمصدر حساب واحد.' },
    {
      type: 'lab',
      title: 'ميزان الرفع والوزن (Lift & Weight Balance)',
      intro: 'ابدأ من الحالة الحالية. غيّر زاوية الهجوم (Angle of Attack) أولاً وحدها، ثم السرعة الحقيقية (True Airspeed)، ثم الارتفاع (Altitude). لا تصلح أكثر من متغير في الخطوة نفسها حتى تعرف أي قوة تحرّكت.',
      params: [
        { key: 'alpha_deg', label: 'زاوية الهجوم (Angle of Attack)', symbol: 'α', unit: 'deg', min: -4, max: 18, step: 0.1, decimals: 1, hint: 'الزاوية بين وتر الجناح (Chord Line) واتجاه الهواء النسبي (Relative Wind).' },
        { key: 'airspeed_ms', label: 'السرعة الحقيقية (True Airspeed)', symbol: 'V', unit: 'm/s', min: 25, max: 95, step: 0.5, decimals: 1 },
        { key: 'altitude_m', label: 'الارتفاع (Altitude)', symbol: 'h', unit: 'm', min: 0, max: 4500, step: 50, decimals: 0, hint: 'كثافة الهواء (Air Density) تنخفض مع الارتفاع، فينخفض الرفع عند نفس السرعة.' },
      ],
      note: 'المؤشرات تُحدَّث عبر الحلّال المشترك (Shared Solver). لا توجد نسخة ثانية من معادلة الرفع داخل هذه الصفحة.',
    },
    {
      type: 'results',
      title: 'قراءة اللوحة الآن',
      metrics: [
        { label: 'الرفع (Lift)', symbol: 'L', unit: 'N', digits: 0, accent: 'lift', value: (c) => c.output.lift_n },
        { label: 'الوزن (Weight)', symbol: 'W', unit: 'N', digits: 0, accent: 'weight', value: (c) => c.output.weights.weight_n },
        { label: 'نسبة الرفع/الوزن (L/W)', symbol: 'L/W', digits: 3, accent: 'accent', value: (c) => c.derived.liftToWeight },
        { label: 'معامل الحمل (Load Factor)', symbol: 'n', digits: 3, accent: 'accent', value: (c) => c.derived.loadFactor },
        { label: 'معامل الرفع (Lift Coefficient)', symbol: 'C_L', digits: 4, accent: 'lift', value: (c) => c.output.cl },
        { label: 'الكبح (Drag)', symbol: 'D', unit: 'N', digits: 0, accent: 'drag', value: (c) => c.output.drag_n },
        { label: 'الدفع الصافي (Excess Thrust)', symbol: 'T-D', unit: 'N', digits: 0, accent: 'thrust', value: (c) => c.derived.excessThrustN },
        { label: 'كثافة الهواء (Air Density)', symbol: 'ρ', unit: 'kg/m³', digits: 4, value: (c) => c.output.atmosphere.rho },
      ],
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'حدود النموذج التي يجب أن تعرفها',
      html: '<p>الرفع (Lift) هنا يُحسب من حلّال شبيكة دوامية خطّي (Linear Vortex Lattice Method, VLM). هذا يعني أن الانهيار (Stall) يُكتشف بحدّ تجريبي على معامل رفع المقطع (Section Lift Coefficient)، لا بمحاكاة انفصال الجريان (Flow Separation). كذلك لا يُحسب أثر الانضغاطية (Compressibility) فوق السرعات الحرجة. حين تصل إلى منطقة الانهيار (Stall Region) في الفصل السادس، سترى اللوحة تحذيراً، لكن الأرقام بعد الحد لن تكون فيزياء حقيقية.</p>',
    },
    { type: 'heading', text: 'معامل الحمل (Load Factor): لغة المناورة', sub: 'كم مرة يزيد الرفع على الوزن؟ هذا هو السؤال الذي يحدد حدود الهيكل (Structural Limits).' },
    {
      type: 'equation',
      block: {
        id: 'eq-loadfactor',
        title: 'معامل الحمل (Load Factor)',
        tex: String.raw`n \;=\; \frac{L}{W} \qquad n_{\text{level}} = 1`,
        vars: [
          { sym: 'n', name: 'معامل الحمل (Load Factor)', unit: '—' },
          { sym: 'L', name: 'الرفع الكلي (Total Lift)', unit: 'N' },
          { sym: 'W', name: 'الوزن (Weight)', unit: 'N' },
        ],
        note: 'عند الميلان الجانبي (Bank Angle) بزاوية φ في مناورة منسقة (Coordinated Turn): n = 1/cos φ. الحد الأقصى (Ultimate Load Factor) في هذه الطائرة مدخل في إعدادات الهيكل، والحلّال يقارن به.',
        live: (ctx) => ({
          substitution: String.raw`n = \frac{${fmt(ctx.output.lift_n, 0)}}{${fmt(ctx.output.weights.weight_n, 0)}} = ${fmt(ctx.derived.loadFactor, 3)}`,
          rows: [
            { label: 'معامل الحمل الحالي (Load Factor)', sym: 'n', value: fmt(ctx.derived.loadFactor, 3), unit: '—', accent: 'accent' },
            { label: 'الحد التصميمي (Ultimate Limit)', sym: 'n_{\\max}', value: fmt(ctx.config.ult_load_factor, 2), unit: '—', accent: 'warn' },
            { label: 'حالة الانهيار (Stall Status)', sym: 'stall', value: ctx.output.is_stalled ? 'نعم (Stalled)' : 'لا (Safe)', accent: ctx.output.is_stalled ? 'danger' : 'thrust' },
          ],
        }),
      },
    },
    {
      type: 'steps',
      title: 'كيف يقرأ المهندس هذه اللوحة؟',
      items: [
        'حدّد القوة التي تريد تفسيرها، ثم ابحث عن سهمها على الطائرة. إن لم تجده، لا تثق بالرقم.',
        'قارن الرفع (Lift) بالوزن (Weight). الفرق ليس «خطأ»، بل حالة طيران. صفر يعني توازناً رأسيًا (Vertical Equilibrium).',
        'قارن الدفع المتاح (Available Thrust) بالكبح (Drag). الفرق يحدد القدرة على التسارع (Acceleration) أو الصعود (Climb).',
        'راقب معامل الرفع (Lift Coefficient) مقابل حدّ الانهيار (Stall Limit). الاقتراب من الحد يعني أن زيادة زاوية الهجوم (Angle of Attack) لن تعطي رفعاً أكبر.',
        'غيّر متغيراً واحداً فقط، ثم أعد القراءة. التغيير المتزامن يخفي السبب.',
      ],
    },
    {
      type: 'quiz',
      question: 'طائرة تطير أفقياً بسرعة ثابتة، والرفع (Lift) يساوي الوزن (Weight) تماماً. ماذا يحدث إذا زادت الكتلة الكلية (Total Mass) دون تغيير السرعة وزاوية الهجوم (Angle of Attack)؟',
      options: [
        'يزداد الرفع (Lift) تلقائياً ليبقى مساوياً للوزن (Weight).',
        'تنخفض نسبة الرفع إلى الوزن (L/W) وتبدأ الطائرة مسار هبوط (Descent) أو تحتاج زاوية هجوم (Angle of Attack) أكبر.',
        'تنخفض كثافة الهواء (Air Density) لتعويض الوزن.',
        'لا شيء، لأن الرفع لا يعتمد على الوزن.',
      ],
      answer: 1,
      explain: 'الرفع (Lift) دالة في الهندسة والسرعة والكثافة وزاوية الهجوم (Angle of Attack)، وليس في الوزن (Weight). زيادة الكتلة (Mass) ترفع الوزن فقط، فيصبح L < W ويظهر تسارع رأسي للأسفل ما لم يزد الطيار زاوية الهجوم أو السرعة.',
    },
    {
      type: 'summary',
      points: [
        'الرفع (Lift) والوزن (Weight) والدفع (Thrust) والكبح (Drag) أربع قوى، لكنها ليست أربع معادلات منفصلة في هذا الكتاب: كلها تُقرأ من حلّال (Solver) واحد.',
        'الرفع L = q S C_L، والضغط الديناميكي (Dynamic Pressure) q = ½ρV² يتغيّر مع الارتفاع (Altitude) والسرعة (Airspeed).',
        'الوزن (Weight) W = m g؛ الكتلة (Mass) لا تتغيّر مع الموقع، والوزن يتغيّر.',
        'الطيران الأفقي المنتظم (Steady Level Flight) يحتاج L = W و T = D، لكن الحلّال لا يفرض هذا الشرط؛ يعرض الحالة الفعلية.',
        'معامل الحمل (Load Factor) n = L/W هو جسر بين الديناميكا الهوائية (Aerodynamics) والهيكل (Structures)، وحدّه التصميمي مدخل في النموذج.',
      ],
    },
  ],
};
