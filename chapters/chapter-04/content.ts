import type { ChapterDefinition } from '../../src/systems/chapterTypes.ts';
import { fmt } from '../../src/systems/chapterTypes.ts';

export const chapter: ChapterDefinition = {
  id: 'chapter-04',
  number: 4,
  part: 'الجزء الثاني · أسس الديناميكا الهوائية (Aerodynamics Foundations)',
  partLabel: 'الجزء الثاني · أسس الديناميكا الهوائية (Aerodynamics Foundations)',
  kicker: 'الفصل الرابع · الغلاف الجوي (Atmosphere)',
  title: 'الغلاف الجوي والضغط الديناميكي (Atmosphere & Dynamic Pressure)',
  subtitle: 'نفس الجناح (Wing) ونفس السرعة يعطيان رفعاً (Lift) مختلفاً على ارتفاع (Altitude) مختلف. السبب ليس سحراً: إنه كثافة الهواء (Air Density).',
  readingMinutes: 13,
  objectives: [
    'حساب درجة الحرارة (Temperature) والضغط (Pressure) والكثافة (Density) في الغلاف الجوي القياسي الدولي (International Standard Atmosphere, ISA).',
    'شرح لماذا تنخفض الكثافة (Air Density) مع الارتفاع (Altitude) وأثر ذلك على الرفع (Lift) والدفع (Thrust).',
    'حساب الضغط الديناميكي (Dynamic Pressure, q) وربطه بالسرعة المكافئة (Equivalent Airspeed, EAS).',
    'حساب رقم ماخ (Mach Number) وتحديد متى تصبح الانضغاطية (Compressibility) مهمة.',
    'قراءة منحنى الغلاف الجوي (Atmosphere Profile) وربطه بلوحة النتائج.',
  ],
  preset: {
    alpha_deg: 2.5,
    altitude_m: 3000.0,
    airspeed_ms: 60.0,
  },
  scene: {
    overlays: { forceVectors: true, axes: false, liftRibbon: true, cgNp: false, vlmPanels: false },
    focus: 'wing',
    cameraPreset: 'perspective',
  },
  blocks: [
    {
      type: 'prose',
      html: '<p>الجناح (Wing) لا يعرف الارتفاع (Altitude). إنه يرى جزيئات هواء تصطدم به، وكلما قلّ عدد هذه الجزيئات في المتر المكعب قلّت القوة التي يمكنه إنتاجها عند نفس السرعة. هذا هو جوهر تأثير الارتفاع: ليس نقصاً في الأكسجين ولا تغيّراً في الجاذبية، بل انخفاض في كثافة الهواء (Air Density).</p><p>لكي نستطيع المقارنة بين يوم وآخر وارتفاع وآخر، نستخدم الغلاف الجوي القياسي الدولي (International Standard Atmosphere, ISA). إنه نموذج مرجعي (Reference Model)، لا وصفاً لحالة الطقس الفعلية. الحلّال هنا يعتمد عليه بالكامل، لذا يجب أن تعرف افتراضاته قبل أن تثق بأرقامه.</p>',
    },
    { type: 'heading', text: 'الغلاف الجوي القياسي (ISA): ثلاث معادلات', sub: 'من حرارة تنخفض بخط مستقيم، إلى ضغط ينخفض أسرع، إلى كثافة تتبع الغاز المثالي (Ideal Gas).' },
    {
      type: 'equation',
      block: {
        id: 'eq-isa-temp',
        title: 'درجة الحرارة في التروبوسفير (Troposphere Temperature)',
        tex: String.raw`T(h) \;=\; T_0 - L\,h \qquad L = 0.0065\ \text{K/m}`,
        vars: [
          { sym: 'T_0', name: 'حرارة مستوى البحر (Sea-Level Temperature)', unit: 'K' },
          { sym: 'L', name: 'معدل الانخفاض الحراري (Temperature Lapse Rate)', unit: 'K/m' },
          { sym: 'h', name: 'الارتفاع الهندسي (Geometric Altitude)', unit: 'm' },
        ],
        note: 'هذا الانخفاض يستمر حتى 11,000 m عند طبقة التروبوبوز (Tropopause). فوقها تصبح الحرارة ثابتة تقريباً 216.65 K في نموذج الغلاف الجوي القياسي (ISA).',
        live: (ctx) => ({
          substitution: String.raw`T = 288.15 - 0.0065 \times ${fmt(ctx.flight.altitude_m, 0)} = ${fmt(ctx.output.atmosphere.T_K, 2)}\ \text{K}`,
          rows: [
            { label: 'الارتفاع (Altitude)', sym: 'h', value: fmt(ctx.flight.altitude_m, 0), unit: 'm', accent: 'accent' },
            { label: 'الحرارة (Temperature)', sym: 'T', value: fmt(ctx.output.atmosphere.T_K, 2), unit: 'K', accent: 'accent' },
            { label: 'الحرارة المئوية (Celsius)', sym: 'T', value: fmt(ctx.output.atmosphere.T_K - 273.15, 2), unit: '°C' },
          ],
        }),
      },
    },
    {
      type: 'equation',
      block: {
        id: 'eq-isa-pressure',
        title: 'الضغط الساكن (Static Pressure)',
        tex: String.raw`p(h) \;=\; p_0\left(\frac{T(h)}{T_0}\right)^{\frac{g}{R L}} \qquad \frac{g}{R L} \approx 5.2559`,
        vars: [
          { sym: 'p_0', name: 'ضغط مستوى البحر (Sea-Level Pressure)', unit: 'Pa' },
          { sym: 'g', name: 'تسارع الجذب الأرضي (Gravity)', unit: 'm/s²' },
          { sym: 'R', name: 'ثابت الغاز للهواء (Specific Gas Constant)', unit: 'J/(kg·K)' },
        ],
        note: 'الأس 5.2559 يجعل الضغط الساكن (Static Pressure) ينخفض أسرع من الحرارة. عند 5,500 m يقترب الضغط من نصف قيمته عند مستوى البحر (Sea Level).',
        live: (ctx) => ({
          substitution: String.raw`p = 101325 \left(\frac{${fmt(ctx.output.atmosphere.T_K, 2)}}{288.15}\right)^{5.2559} = ${fmt(ctx.output.atmosphere.P_Pa, 0)}\ \text{Pa}`,
          rows: [
            { label: 'الضغط الساكن (Static Pressure)', sym: 'p', value: fmt(ctx.output.atmosphere.P_Pa, 0), unit: 'Pa', accent: 'accent' },
            { label: 'الضغط (Pressure)', sym: 'p', value: fmt(ctx.output.atmosphere.P_Pa / 1000, 2), unit: 'kPa' },
            { label: 'نسبة الضغط لمستوى البحر (Pressure Ratio)', sym: 'p/p_0', value: fmt(ctx.output.atmosphere.P_Pa / 101325, 4), unit: '—' },
          ],
        }),
      },
    },
    {
      type: 'equation',
      block: {
        id: 'eq-density',
        title: 'الكثافة والضغط الديناميكي (Density & Dynamic Pressure)',
        tex: String.raw`\rho = \frac{p}{R\,T} \qquad q = \tfrac{1}{2}\rho V^{2}`,
        vars: [
          { sym: '\\rho', name: 'كثافة الهواء (Air Density)', unit: 'kg/m³' },
          { sym: 'R', name: 'ثابت الغاز النوعي (Gas Constant)', unit: '287.05 J/(kg·K)' },
          { sym: 'q', name: 'الضغط الديناميكي (Dynamic Pressure)', unit: 'Pa' },
        ],
        note: 'q (Dynamic Pressure) هو المقياس الحقيقي لشدة الجريان (Flow Intensity). سرعتان مختلفتان على ارتفاعين مختلفين قد تعطيان نفس q، وبالتالي نفس الرفع (Lift) عند نفس C_L.',
        live: (ctx) => ({
          substitution: String.raw`\rho = \frac{${fmt(ctx.output.atmosphere.P_Pa, 0)}}{287.05 \times ${fmt(ctx.output.atmosphere.T_K, 2)}} = ${fmt(ctx.output.atmosphere.rho, 4)}`,
          rows: [
            { label: 'الكثافة (Air Density)', sym: '\\rho', value: fmt(ctx.output.atmosphere.rho, 4), unit: 'kg/m³', accent: 'accent' },
            { label: 'الضغط الديناميكي (Dynamic Pressure)', sym: 'q', value: fmt(ctx.derived.q, 0), unit: 'Pa', accent: 'lift' },
            { label: 'نسبة الكثافة (Density Ratio)', sym: '\\sigma', value: fmt(ctx.output.atmosphere.rho / 1.225, 4), unit: '—' },
          ],
        }),
      },
    },
    { type: 'chart', chart: 'atmosphere', title: 'الغلاف الجوي (Atmosphere) من مستوى البحر إلى 12,000 m', caption: 'منحنى كثافة الهواء (Air Density) مع الارتفاع (Altitude) وفق نموذج ISA القياسي.' },
    { type: 'heading', text: 'لماذا يهمّ الطيار؟ ثلاث نتائج مباشرة', sub: 'ارتفاع أعلى يعني: رفع أقل (Lower Lift)، دفع أقل (Lower Thrust)، وسرعة انهيار أعلى (Higher Stall Speed).' },
    {
      type: 'steps',
      title: 'أثر الارتفاع على الأداء (Altitude Effects on Performance)',
      items: [
        '<b>الرفع (Lift):</b> عند نفس السرعة الحقيقية (True Airspeed, TAS) وα، ينخفض الرفع لأن ρ أقل. للحفاظ على الوزن يجب زيادة السرعة أو α.',
        '<b>الدفع (Thrust):</b> المحرك (Engine) والمروحة (Propeller) يعملان على كتلة هواء أقل، فينخفض الدفع المتاح (Available Thrust). لهذا يصعب الصعود (Climb) على الارتفاعات العالية.',
        '<b>سرعة الانهيار (Stall Speed):</b> V_stall = √(2W/(ρ S C_Lmax)) تزداد مع انخفاض ρ. المسافة المطلوبة للإقلاع (Takeoff) والهبوط (Landing) تزداد أيضاً.',
        '<b>السرعة المكافئة (Equivalent Airspeed, EAS):</b> الطيار يقرأ سرعة مرتبطة بـq، لا بالسرعة الحقيقية، لأنها تعكس قوة الجريان الفعلية.',
      ],
    },
    {
      type: 'equation',
      block: {
        id: 'eq-mach',
        title: 'رقم ماخ (Mach Number)',
        tex: String.raw`M = \frac{V}{a} \qquad a = \sqrt{\gamma R T}`,
        vars: [
          { sym: 'M', name: 'رقم ماخ (Mach Number)', unit: '—' },
          { sym: 'a', name: 'سرعة الصوت المحلية (Local Speed of Sound)', unit: 'm/s' },
          { sym: '\\gamma', name: 'نسبة الحرارة النوعية (Specific Heat Ratio)', unit: '1.4' },
        ],
        note: 'الحلّال يحسب رقم ماخ (Mach Number) ويعرضه، لكنه لا يضيف تصحيح الانضغاطية (Compressibility Correction) إلى الرفع أو الكبح. فوق M ≈ 0.3 تبدأ الأرقام بالابتعاد عن الواقع.',
        live: (ctx) => ({
          substitution: String.raw`M = \frac{${fmt(ctx.flight.airspeed_ms, 2)}}{${fmt(ctx.output.atmosphere.a_ms, 2)}} = ${fmt(ctx.output.mach, 4)}`,
          rows: [
            { label: 'سرعة الصوت (Speed of Sound)', sym: 'a', value: fmt(ctx.output.atmosphere.a_ms, 2), unit: 'm/s', accent: 'thrust' },
            { label: 'رقم ماخ (Mach Number)', sym: 'M', value: fmt(ctx.output.mach, 4), unit: '—', accent: ctx.output.mach > 0.3 ? 'warn' : 'thrust' },
            { label: 'اللزوجة الديناميكية (Dynamic Viscosity)', sym: '\\mu', value: (ctx.output.atmosphere.mu * 1e5).toFixed(4), unit: '×10⁻⁵ Pa·s' },
          ],
        }),
      },
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'الغلاف القياسي (ISA) ليس الطقس الفعلي',
      html: '<p>في يوم صحراوي حار (Hot Day / High Density Altitude)، تكون الكثافة الفعلية أقل من نموذج ISA عند نفس الارتفاع، فينتج رفع أقل ومسافة إقلاع أطول. الحلّال لا يملك مدخلاً لدرجة الحرارة الفعلية أو الرطوبة؛ إنه يحسب ISA فقط. لا تستخدم نتائجه لاتخاذ قرار طيران فعلي.</p>',
    },
    {
      type: 'dialogue',
      scene: 'في مكتب العمليات — قبل رحلة إلى ارتفاع 3,000 m',
      lines: [
        { who: 'م/ هاني رمزي', role: 'مهندس مبتدئ (Junior Engineer)', text: 'السرعة نفسها 60 m/s، لكن الرفع (Lift) على 3,000 m أقل بنحو 25%. هل المشكلة في الحلّال؟', tone: 'junior' },
        { who: 'م/ نيللي كريم', role: 'مهندسة الديناميكا الهوائية (Aerodynamics Engineer)', text: 'لا. كثافة الهواء (Air Density) على 3,000 m تقارب 0.74 من قيمتها عند مستوى البحر (Sea Level). الرفع يتناسب معها مباشرة. أضف إلى السرعة أو زاوية الهجوم (Angle of Attack) إن أردت تعويضاً كاملاً.', tone: 'aero' },
        { who: 'طلعت زكريا', role: 'مسؤول البوفيه', text: 'أو اطلب من الطيار أن يطير على ارتفاع أقل، وقهوتنا تبقى ساخنة في الحالتين.', tone: 'cafe' },
      ],
    },
    {
      type: 'lab',
      title: 'اصعد تدريجياً وراقب الكثافة (Density)',
      intro: 'ابدأ من مستوى البحر (Sea Level). ارفع الارتفاع (Altitude) بمقدار 500 m كل مرة، وأعد ضبط السرعة لترى متى يعود الرفع إلى قيمته الأصلية.',
      params: [
        { key: 'altitude_m', label: 'الارتفاع (Altitude)', symbol: 'h', unit: 'm', min: 0, max: 8000, step: 100, decimals: 0 },
        { key: 'airspeed_ms', label: 'السرعة الحقيقية (True Airspeed)', symbol: 'V', unit: 'm/s', min: 30, max: 95, step: 0.5, decimals: 1 },
        { key: 'alpha_deg', label: 'زاوية الهجوم (Angle of Attack)', symbol: 'α', unit: 'deg', min: 0, max: 14, step: 0.1, decimals: 1 },
      ],
      note: 'عند 8,000 m تكون الكثافة (Air Density) أقل من نصف قيمتها عند مستوى البحر تقريباً. لاحظ كيف يحتاج الرفع إلى سرعة أعلى بكثير.',
    },
    {
      type: 'results',
      title: 'حالة الغلاف الجوي الآن (Atmospheric State)',
      metrics: [
        { label: 'الحرارة (Temp K)', symbol: 'T', unit: 'K', digits: 1, value: (c) => c.output.atmosphere.T_K },
        { label: 'الحرارة (Temp °C)', symbol: 'T', unit: '°C', digits: 1, value: (c) => c.output.atmosphere.T_K - 273.15 },
        { label: 'الضغط الساكن (Pressure)', symbol: 'p', unit: 'kPa', digits: 2, accent: 'accent', value: (c) => c.output.atmosphere.P_Pa / 1000 },
        { label: 'الكثافة (Air Density)', symbol: 'ρ', unit: 'kg/m³', digits: 4, accent: 'lift', value: (c) => c.output.atmosphere.rho },
        { label: 'الضغط الديناميكي (Dynamic Press.)', symbol: 'q', unit: 'kPa', digits: 2, accent: 'lift', value: (c) => c.derived.dynamicPressureKpa },
        { label: 'سرعة الصوت (Speed of Sound)', symbol: 'a', unit: 'm/s', digits: 1, value: (c) => c.output.atmosphere.a_ms },
        { label: 'رقم ماخ (Mach Number)', symbol: 'M', digits: 3, accent: 'warn', value: (c) => c.output.mach },
        { label: 'الرفع (Lift)', symbol: 'L', unit: 'N', digits: 0, accent: 'lift', value: (c) => c.output.lift_n },
      ],
    },
    {
      type: 'quiz',
      question: 'طائرة تحافظ على نفس السرعة الحقيقية (True Airspeed) ونفس زاوية الهجوم (Angle of Attack)، لكنها تصعد من 1,000 m إلى 3,000 m. ماذا يحدث للرفع (Lift) والكبح (Drag)؟',
      options: [
        'يزدادان لأن الهواء يصبح أرق.',
        'ينخفضان بنفس النسبة تقريباً لأن الضغط الديناميكي (Dynamic Pressure, q) ينخفض، بينما تبقى النسبة L/D قريبة من ثباتها.',
        'ينخفض الرفع فقط، والكبح ثابت.',
        'لا يتغيّران لأن السرعة لم تتغيّر.',
      ],
      answer: 1,
      explain: 'الرفع (Lift) والكبح (Drag) يتناسبان مع q = ½ρV². انخفاض ρ يخفض q، فينخفض كلاهما بنفس النسبة عند ثبات CL وCD، وتبقى نسبة الرفع للكبح (L/D) تقريباً ثابتة (مع تغيّر طفيف في رقم رينولدز Reynolds Number).',
    },
    {
      type: 'summary',
      points: [
        'الغلاف الجوي القياسي (ISA) نموذج مرجعي: حرارة تنخفض خطياً حتى 11 km، وضغط يتبع قانون الأس، وكثافة من قانون الغاز المثالي (Ideal Gas Law).',
        'الضغط الديناميكي (Dynamic Pressure) q = ½ρV² هو المقياس الحقيقي لشدة الجريان، وليس السرعة الحقيقية وحدها.',
        'الارتفاع (Altitude) يخفض ρ فيخفض الرفع والدفع ويرفع سرعة الانهيار (Stall Speed).',
        'رقم ماخ (Mach Number) يُحسب ويُعرض، لكن تصحيح الانضغاطية (Compressibility) غير مضمّن في النموذج.',
        'الحلّال لا يمثل الطقس الفعلي؛ لا تستخدم نتائجه لقرارات طيران حقيقية.',
      ],
    },
  ],
};
