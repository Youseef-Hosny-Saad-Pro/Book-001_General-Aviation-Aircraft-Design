import type { ChapterDefinition } from '../../src/systems/chapterTypes.ts';
import { fmt } from '../../src/systems/chapterTypes.ts';

export const chapter: ChapterDefinition = {
  id: 'chapter-03',
  number: 3,
  part: 'الجزء الأول · أساسيات هندسة الطيران (Aerospace Engineering Fundamentals)',
  partLabel: 'الجزء الأول · أساسيات هندسة الطيران (Aerospace Engineering Fundamentals)',
  kicker: 'الفصل الثالث · الإطار المرجعي (Reference Frame)',
  title: 'نظام الإحداثيات وزاوية الهجوم (Coordinate System & Angle of Attack)',
  subtitle: 'قبل أن تحسب قوة، يجب أن تتفق على الاتجاه. الزاوية التي نسميها α (Angle of Attack) ليست زاوية شكلية؛ هي المدخل الأول لكل حلّال.',
  readingMinutes: 12,
  objectives: [
    'وصف نظام محاور الجسم (Body Axes System) المستخدم في النموذج واتجاه كل محور.',
    'تعريف زاوية الهجوم (Angle of Attack) هندسياً بدلالة مركّبات سرعة الهواء (Airspeed Components).',
    'التمييز بين زاوية الهجوم (Angle of Attack) وزاوية الميلان (Pitch Angle) وزاوية المسار (Flight Path Angle).',
    'ربط إشارة α باتجاه عزم الرفع وثبات الطائرة (Aircraft Stability).',
    'قراءة أسهم المحاور على الطائرة دون الخلط بين محاور الجسم (Body Axes) ومحاور الأرض (Earth Axes).',
  ],
  preset: {
    alpha_deg: 4.0,
    altitude_m: 1000.0,
    airspeed_ms: 55.0,
  },
  scene: {
    overlays: { forceVectors: true, axes: true, liftRibbon: true, cgNp: true, vlmPanels: false },
    focus: 'none',
    cameraPreset: 'side',
  },
  blocks: [
    {
      type: 'prose',
      html: '<p>كل معادلة في هذا الكتاب تعمل داخل إطار مرجعي (Reference Frame). إن لم نحدد أين الأمام وأين الأعلى، تصبح كلمة «رفع (Lift)» بلا معنى. في الطيران نستخدم عادةً نظامين: محاور الأرض (Earth / Inertial Axes: شمال، شرق، أسفل) ومحاور الجسم (Body Axes) المثبتة في الطائرة. الحلّال هنا يستخدم محاور جسم غير تقليدية قليلاً، ويجب أن تعرفها قبل أن تقرأ أي إشارة.</p>',
    },
    {
      type: 'table',
      caption: 'محاور الجسم (Body Axes) في هذا النموذج (كما هي معرفة في محرك المشهد)',
      headers: ['المحور (Axis)', 'الاتجاه الموجب (Positive Direction)', 'الدوران حوله (Rotation)', 'ملاحظة (Note)'],
      rows: [
        ['X', 'إلى الخلف (Aft)', 'الميلان الجانبي / الالتفاف (Roll)', 'المروحة عند x سالب، الذيل عند x موجب'],
        ['Y', 'إلى يمين الطيار (Starboard)', 'الانحراف / الانعراج (Yaw)', 'الجناح الأيمن في +Y'],
        ['Z', 'إلى أعلى (Up)', 'الميلان الطولي / الخطران (Pitch)', 'الرفع الموجب في +Z'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'لماذا هذا الترتيب؟',
      html: '<p>معظم كتب الطيران تستخدم X إلى الأمام (Forward) وZ إلى الأسفل (Down) ضمن اصطلاح NED. النموذج الأصلي بُني بـX إلى الخلف (Aft) وZ إلى الأعلى (Up) لأن ذلك يسهّل بناء الطائرة في Three.js ويجعل الأعلى مرئياً مباشرة. المهم ليس الاختيار، بل الاتساق (Consistency): كل المعادلات والأسهم في هذا الكتاب تستخدم نفس الاصطلاح. لا تخلط بينه وبين الاصطلاح التقليدي عند مقارنة النتائج بمراجع خارجية.</p>',
    },
    { type: 'heading', text: 'زاوية الهجوم (Angle of Attack): الزاوية بين الوتر والريح', sub: 'ليست زاوية صعود الطائرة (Climb Angle)، ولا زاوية ميلانها (Pitch Angle).' },
    {
      type: 'prose',
      html: '<p>زاوية الهجوم (Angle of Attack, α) هي الزاوية بين خط وتر الجناح (Wing Chord Line) واتجاه الهواء النسبي (Relative Wind). إذا كانت الطائرة تصعد بزاوية 10 درجات لكن وتر جناحها موازٍ لمسارها، فإن α قد تبقى قريبة من الصفر. وإذا كانت تهبط بمقدار 5 درجات مع أنف مرفوع، فقد تكون α كبيرة. الزاوية التي تهم الجناح هي الزاوية بينه وبين الهواء، لا بينه وبين الأرض.</p><p>هندسياً، إذا حللنا سرعة الهواء النسبية (Relative Wind) إلى مركّبة أفقية u ومركّبة عمودية w في مستوى التناظر (Symmetry Plane)، فإن α = arctan(w/u). الإشارة مهمة: أنف مرفوع بالنسبة للريح يعني α موجبة.</p>',
    },
    {
      type: 'equation',
      block: {
        id: 'eq-alpha',
        title: 'تعريف زاوية الهجوم (Angle of Attack Definition)',
        tex: String.raw`\alpha \;=\; \arctan\!\left(\frac{w}{u}\right) \qquad \vec{V}_{\infty} = u\,\hat{x} + w\,\hat{z}`,
        vars: [
          { sym: '\\alpha', name: 'زاوية الهجوم (Angle of Attack)', unit: 'rad أو deg' },
          { sym: 'u', name: 'مركّبة السرعة على وتر الجناح (Chordwise Velocity)', unit: 'm/s' },
          { sym: 'w', name: 'مركّبة السرعة العمودية على الوتر (Normal Velocity)', unit: 'm/s' },
        ],
        note: 'الحلّال يستقبل α بالدرجات ويحوّلها داخلياً إلى راديان (Radians). كل المشتقات الأيروديناميكية (Aerodynamic Derivatives) مثل C_Lα تُحسب لكل راديان ثم تُعرض بالوحدات المناسبة.',
        live: (ctx) => ({
          substitution: String.raw`\alpha = ${fmt(ctx.flight.alpha_deg, 2)}^{\circ} = ${fmt((ctx.flight.alpha_deg * Math.PI) / 180, 4)}\ \text{rad}`,
          rows: [
            { label: 'زاوية الهجوم (Angle of Attack)', sym: '\\alpha', value: fmt(ctx.flight.alpha_deg, 2), unit: 'deg', accent: 'accent' },
            { label: 'السرعة (Airspeed)', sym: 'V', value: fmt(ctx.flight.airspeed_ms, 2), unit: 'm/s', accent: 'thrust' },
            { label: 'معامل الرفع (Lift Coefficient)', sym: 'C_L', value: fmt(ctx.output.cl, 4), unit: '—', accent: 'lift' },
            { label: 'ميل منحنى الرفع (Lift Curve Slope)', sym: 'C_{L\\alpha}', value: fmt(ctx.output.cl_alpha_per_rad, 3), unit: '1/rad', accent: 'lift' },
          ],
        }),
      },
    },
    { type: 'chart', chart: 'forces', title: 'القوى في الإطار الحالي (Forces in Current Frame)', caption: 'غيّر α وراقب كيف يتغيّر الرفع (Lift) والكبح (Drag) معاً. الزيادة ليست مجانية: كل درجة إضافية تدفع الكبح المستحث (Induced Drag) إلى الأعلى.' },
    { type: 'heading', text: 'ثلاث زوايا لا يجوز خلطها', sub: 'α (Angle of Attack)، وθ (Pitch Angle)، وγ (Flight Path Angle). الأولى للهواء، والثانية للأرض، والثالثة للمسار.' },
    {
      type: 'table',
      caption: 'الزوايا الثلاث في الطيران (The Three Flight Angles)',
      headers: ['الزاوية (Angle)', 'الرمز (Symbol)', 'بين ماذا وماذا (Definition)', 'تغيّرها يعني (Effect)'],
      rows: [
        ['زاوية الهجوم (Angle of Attack)', 'α', 'وتر الجناح (Chord) والهواء النسبي (Relative Wind)', 'تغيّر الرفع (Lift) والكبح (Drag) فوراً'],
        ['زاوية الميلان (Pitch Angle)', 'θ', 'محور الجسم الطولي (Body Axis) والأفق الأرضي (Horizon)', 'تغيّر وضع الأنف (Attitude)، لا بالضرورة الرفع'],
        ['زاوية المسار (Flight Path Angle)', 'γ', 'متجه السرعة (Velocity Vector) والأفق (Horizon)', 'تصف صعوداً (Climb) أو هبوطاً (Descent) فعلياً'],
      ],
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'خطأ شائع في القراءة',
      html: '<p>عندما ترفع أنف الطائرة دون تغيير القدرة (Power)، قد تزيد α وتزيد الرفع (Lift) لحظياً، لكن السرعة (Airspeed) تبدأ بالانخفاض لأن مركّبة الوزن تعارض الدفع (Thrust). بعد فترة قد تعود α إلى قيمة توازن جديدة عند سرعة أقل. قراءة α وحدها لا تكفي؛ اقرأها مع V وn.</p>',
    },
    {
      type: 'dialogue',
      scene: 'أمام شاشة الحلّال — مراجعة إعدادات',
      lines: [
        { who: 'م/ هاني رمزي', role: 'مهندس مبتدئ (Junior Engineer)', text: 'غيّرت زاوية الهجوم (Angle of Attack) من 2 إلى 6 درجات، والرفع (Lift) زاد. لكن الطائرة في الصورة لم ترفع أنفها بنفس المقدار. لماذا؟', tone: 'junior' },
        { who: 'م/ نيللي كريم', role: 'مهندسة الديناميكا الهوائية (Aerodynamics Engineer)', text: 'لأن α مدخل مستقل (Independent Input) في هذا الحلّال، وليست ناتجاً من موازنة العزوم (Trimming Moments). نحن ندرس استجابة الجناح لزاوية معينة، لا نطلب من الطائرة أن تجد وضعها المتزن بنفسها.', tone: 'aero' },
        { who: 'م/ حسن حسني', role: 'رئيس المهندسين (Chief Engineer)', text: 'وهذا فرق مهم بين أداة تحليل (Analysis Tool) وأداة طيران. الأداة تجيب على «ماذا لو»، والطيران يجيب على «ماذا حدث».', tone: 'chief' },
      ],
    },
    {
      type: 'lab',
      title: 'حرّك الزاوية وراقب السهم',
      intro: 'شغّل أسهم القوى (Force Vectors) والمحاور (Axes). غيّر α بين -4 و18 درجة. لاحظ متى يبدأ معامل الرفع (Lift Coefficient) بالاقتراب من حدّه.',
      params: [
        { key: 'alpha_deg', label: 'زاوية الهجوم (Angle of Attack)', symbol: 'α', unit: 'deg', min: -4, max: 18, step: 0.1, decimals: 1 },
        { key: 'airspeed_ms', label: 'السرعة (Airspeed)', symbol: 'V', unit: 'm/s', min: 30, max: 90, step: 0.5, decimals: 1 },
      ],
      note: 'زوايا الهجوم السالبة (Negative Angles of Attack) ليست خطأً: الطائرة تحتاجها في الهبوط السريع أو المناورات، وقد ينتج الجناح رفعاً سالباً (Negative Lift).',
    },
    {
      type: 'results',
      title: 'الزوايا والمشتقات (Angles & Derivatives)',
      metrics: [
        { label: 'زاوية الهجوم (Angle of Attack)', symbol: 'α', unit: 'deg', digits: 2, accent: 'accent', value: (c) => c.flight.alpha_deg },
        { label: 'معامل الرفع (Lift Coefficient)', symbol: 'C_L', digits: 4, accent: 'lift', value: (c) => c.output.cl },
        { label: 'ميل الرفع (Lift Slope)', symbol: 'C_Lα', unit: '1/rad', digits: 3, value: (c) => c.output.cl_alpha_per_rad },
        { label: 'معامل العزم (Moment Coeff.)', symbol: 'C_m', digits: 4, accent: 'warn', value: (c) => c.output.cm },
        { label: 'ميل العزم (Pitch Stiffness)', symbol: 'C_mα', unit: '1/rad', digits: 4, accent: 'warn', value: (c) => c.output.cm_alpha_per_rad },
        { label: 'هامش الانهيار (Stall Margin)', symbol: 'ΔC_L', digits: 3, accent: 'danger', value: (c) => c.derived.clMax3d - c.output.cl },
      ],
    },
    {
      type: 'quiz',
      question: 'طائرة تهبط بمسار (Flight Path) يميل 6 درجات نحو الأسفل، ووتر جناحها (Wing Chord) موازٍ تقريباً لمسار الهبوط. ماذا نقول عن زاوية الهجوم (Angle of Attack)؟',
      options: [
        'α تساوي 6 درجات بالضرورة لأن المسار مائل.',
        'α قريبة من الصفر لأن الوتر (Chord) موازٍ للهواء النسبي (Relative Wind)، رغم أن المسار مائل.',
        'α سالبة دائماً في الهبوط.',
        'α تساوي زاوية الميلان (Pitch Angle) θ.',
      ],
      answer: 1,
      explain: 'α تقيس الزاوية بين الوتر (Chord) والهواء النسبي (Relative Wind). إذا كان الوتر موازياً لمسار الهبوط، فالهواء يصل موازياً للوتر تقريباً، وتبقى α صغيرة حتى لو كان المسار مائلاً عن الأفق.',
    },
    {
      type: 'summary',
      points: [
        'محاور الجسم (Body Axes) هنا: +X إلى الخلف (Aft)، +Y إلى اليمين (Starboard)، +Z إلى الأعلى (Up)، ويجب الالتزام بها في كل الحسابات.',
        'زاوية الهجوم (Angle of Attack, α) هي الزاوية بين الوتر (Chord) والهواء النسبي (Relative Wind)، لا بين الأنف والأفق.',
        'α (Angle of Attack) وθ (Pitch Angle) وγ (Flight Path Angle) ثلاث زوايا مختلفة، وخلطها يؤدي إلى تفسير خاطئ للرفع.',
        'الحلّال يستقبل α كمدخل مستقل ولا يفرض توازن العزوم (Moment Trim)؛ هذه مسؤولية الفصل التاسع.',
        'إشارة α مهمة: السالبة تعني ريحاً من الأعلى، وقد تنتج رفعاً سالباً (Negative Lift).',
      ],
    },
  ],
};
