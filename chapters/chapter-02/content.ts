import type { ChapterDefinition } from '../../src/systems/chapterTypes.ts';
import { fmt } from '../../src/systems/chapterTypes.ts';

export const chapter: ChapterDefinition = {
  id: 'chapter-02',
  number: 2,
  part: 'الجزء الأول · أساسيات هندسة الطيران (Aerospace Engineering Fundamentals)',
  partLabel: 'الجزء الأول · أساسيات هندسة الطيران (Aerospace Engineering Fundamentals)',
  kicker: 'الفصل الثاني · التشريح (Aircraft Anatomy)',
  title: 'الطائرة وأجزاؤها (Aircraft & Components)',
  subtitle: 'كل جزء في هذه الطائرة له وظيفة أيروديناميكية (Aerodynamic Function)، وكل وظيفة لها ثمن في الوزن (Weight) والكبح (Drag).',
  readingMinutes: 13,
  objectives: [
    'تحديد الأجزاء الرئيسية للطائرة (Aircraft Components) ووصف الوظيفة الأيروديناميكية لكل منها.',
    'التمييز بين الجناح (Wing) والذيل الأفقي (Horizontal Tail) والذيل الرأسي (Vertical Tail) من حيث القوة والعزم (Moment).',
    'شرح دور القمرة (Cabin) والزجاج الأمامي (Windshield) في الكبح الطفيلي (Parasite Drag).',
    'قراءة هندسة الجناح المخططية (Wing Planform Geometry) وربطها بمساحة الرفع (Lift Area).',
    'استخدام أوضاع الكاميرا لعزل كل مكوّن قبل تعديل هندسته.',
  ],
  preset: {
    alpha_deg: 2.5,
    altitude_m: 1524.0,
    airspeed_ms: 58.0,
  },
  scene: {
    overlays: { forceVectors: false, axes: false, liftRibbon: true, cgNp: true, vlmPanels: false },
    focus: 'wing',
    cameraPreset: 'perspective',
  },
  blocks: [
    {
      type: 'prose',
      html: '<p>الطائرة ليست مجموعة أجزاء جُمّعت لتشبه طائرة. كل سطح فيها موجود لأنه يحلّ مشكلة: الجناح (Wing) ينتج الرفع (Lift)، والذيل الأفقي (Horizontal Stabilizer) يوازن العزم (Pitching Moment)، والذيل الرأسي (Vertical Stabilizer) يقاوم الانحراف (Yaw)، والجسم (Fuselage) يحمل الحمولة (Payload) ويقلّل الكبح (Drag)، والمروحة (Propeller) تحوّل القدرة (Power) إلى دفع (Thrust). حتى العجلات / معدات الهبوط (Landing Gear)، وهي لا تعمل في الجو، تحدد كيف تبدأ الرحلة وتنتهي.</p><p>في هذا الفصل سنمشي على الطائرة جزءاً جزءاً. استخدم أزرار التركيز في منصة العرض لتقريب الكاميرا من كل مكوّن. لاحظ أن الطائرة هنا ليست صورة: هي نموذج إجرائي كامل (Procedural 3D Model)، وكل تغيير في الهندسة يمر عبر نفس المحرك الذي يحسب الأرقام.</p>',
    },
    { type: 'heading', text: 'الجناح (Wing): المصنع الذي ينتج الرفع', sub: 'مساحة مرجعية (Reference Area)، باع (Span)، وتر (Chord)، واستطالة (Aspect Ratio). أربعة أرقام تصف شكل الجناح كله.' },
    {
      type: 'prose',
      html: '<p>الجناح (Wing) هو أكثر سطح حساس في الطائرة. مقطعه الجانبي / الجنيح (Airfoil) من عائلة NACA رباعية الأرقام، وهنا NACA 2412: انحناء أقصى (Maximum Camber) 2% من الوتر (Chord) عند 40% من الوتر، وسماكة قصوى (Maximum Thickness) 12%. هذا المقطع وحده لا يكفي؛ توزيع الوتر على الباع (Span)، أي نسبة التضييق (Taper Ratio)، يحدد كيف يتوزع الرفع من الجذر (Root) إلى الطرف (Tip).</p><p>الجناح في هذا النموذج يحتوي أيضاً على القلابات (Flaps) والجنيحات (Ailerons). القلابات (Flaps) تزيد انحناء المقطع (Camber) وبالتالي معامل الرفع الأقصى (Maximum Lift Coefficient) عند السرعات المنخفضة، والجنيحات (Ailerons) تُستخدم للتحكم الجانبي (Roll Control) حول المحور الطولي (Longitudinal Axis). الحلّال الحالي يتعامل مع هندسة الجناح الأساسية؛ زوايا أسطح التحكم (Control Surfaces) ليست ضمن مدخلات الشبيكة الدوامية (VLM) بعد، وهذه حدود يجب ذكرها بصراحة.</p>',
    },
    {
      type: 'equation',
      block: {
        id: 'eq-planform',
        title: 'مساحة الجناح المخططية (Wing Planform Area)',
        tex: String.raw`S \;=\; \frac{b}{2}\,(c_r + c_t) \qquad \lambda \;=\; \frac{c_t}{c_r}`,
        vars: [
          { sym: 'S', name: 'المساحة المرجعية (Reference Area)', unit: 'm²' },
          { sym: 'b', name: 'الباع (Wingspan)', unit: 'm' },
          { sym: 'c_r', name: 'وتر الجذر (Root Chord)', unit: 'm' },
          { sym: 'c_t', name: 'وتر الطرف (Tip Chord)', unit: 'm' },
          { sym: '\\lambda', name: 'نسبة التضييق (Taper Ratio)', unit: '—' },
        ],
        note: 'الحلّال لا يأخذ c_r وc_t مباشرة؛ يأخذ S وb وλ ثم يشتق الوترين. هذا يضمن أن المساحة المدخلة هي المساحة المستخدمة فعلاً في حساب الرفع.',
        live: (ctx) => ({
          substitution: String.raw`S = \frac{${fmt(ctx.config.span_m, 2)}}{2}\,(${fmt(ctx.output.wing.c_r, 3)} + ${fmt(ctx.output.wing.c_t, 3)}) = ${fmt(ctx.config.area_m2, 2)}`,
          rows: [
            { label: 'الباع (Wingspan)', sym: 'b', value: fmt(ctx.config.span_m, 2), unit: 'm', accent: 'accent' },
            { label: 'وتر الجذر (Root Chord)', sym: 'c_r', value: fmt(ctx.output.wing.c_r, 3), unit: 'm', accent: 'lift' },
            { label: 'وتر الطرف (Tip Chord)', sym: 'c_t', value: fmt(ctx.output.wing.c_t, 3), unit: 'm', accent: 'lift' },
            { label: 'المساحة (Area)', sym: 'S', value: fmt(ctx.config.area_m2, 2), unit: 'm²', accent: 'lift' },
          ],
        }),
      },
    },
    { type: 'chart', chart: 'wingPlanform', title: 'مخطط الجناح من الأعلى (Wing Planform)', caption: 'الشكل يُرسم من نفس c_r وc_t وb المستخدمة في الحلّال. حرّك الباع (Span) أو نسبة التضييق (Taper Ratio) في المختبر وراقب المخطط.' },
    { type: 'heading', text: 'الذيل (Empennage): ثلاثة أسطح، ثلاث مهام', sub: 'الثبات (Stability) ليس رفاهية؛ هو ما يجعل الطائرة قابلة للطيران أصلاً.' },
    {
      type: 'table',
      caption: 'أسطح الطائرة والذيل (Aircraft & Empennage Surfaces) في نموذج C172S الافتراضي',
      headers: ['السطح (Surface)', 'المهمة (Function)', 'القوة/العزم (Force/Moment)', 'المدخلات (Inputs)'],
      rows: [
        ['الذيل الأفقي (Horizontal Tail)', 'يوازن عزم الرفع حول مركز الثقل (CG)', 'رفع صغير للأسفل أو للأعلى (Tail Lift)', 'المساحة (Area)، الباع (Span)، الذراع (Arm)'],
        ['الذيل الرأسي (Vertical Tail)', 'يقاوم الانحراف (Yaw) ويوفر ثباتاً اتجاهياً (Directional Stability)', 'قوة جانبية (Side Force)', 'المساحة (Area)، الباع (Span)'],
        ['الجناح (Main Wing)', 'ينتج الرفع الأساسي (Primary Lift)', 'رفع (Lift) + كبح (Drag)', 'المساحة (Area)، الباع (Span)، التضييق (Taper)'],
        ['الجسم (Fuselage)', 'يحمل الحمولة (Payload) ويصل الأجزاء', 'كبح طفيلي (Parasite Drag) + عزم (Moment)', 'الطول (Length)، القطر (Diameter)'],
        ['المروحة (Propeller)', 'تحوّل قدرة العمود (Shaft Power) إلى دفع (Thrust)', 'دفع (Thrust)', 'القدرة (Power)، الكفاءة (Efficiency)'],
      ],
    },
    {
      type: 'prose',
      html: '<p>لاحظ أن الذيل الأفقي (Horizontal Tail) في كثير من الطائرات العامة ينتج رفعاً <b>سالباً (Downforce / Negative Lift)</b> في الطيران العادي، لأن مركز الثقل (Center of Gravity, CG) يقع أمام المركز الأيروديناميكي (Aerodynamic Center, AC) للجناح. هذا الرفع السالب ليس خطأً؛ هو الثمن الذي ندفعه مقابل الثبات الطولي (Longitudinal Stability). في الفصل التاسع سترى كيف يترجم هذا الثمن إلى معادلة مركز الثقل (CG) والهامش الساكن (Static Margin).</p>',
    },
    {
      type: 'dialogue',
      scene: 'عند مقدمة الطائرة — فحص ما قبل الطيران (Pre-flight Inspection)',
      lines: [
        { who: 'م/ هاني رمزي', role: 'مهندس مبتدئ (Junior Engineer)', text: 'لماذا لا نجعل الذيل الأفقي (Horizontal Tail) أكبر قليلاً؟ سيعطينا ثباتاً (Stability) أكثر دون أي مشكلة.', tone: 'junior' },
        { who: 'م/ نيللي كريم', role: 'مهندسة الديناميكا الهوائية (Aerodynamics Engineer)', text: 'ثبات أكثر، ووزن أكثر، وكبح طفيلي (Parasite Drag) أكثر، ورفع سالب أكبر يعني حملاً أشد على الجناح. كل سنتيمتر مربع هنا مقايضة (Trade-off).', tone: 'aero' },
        { who: 'م/ حسن حسني', role: 'رئيس المهندسين (Chief Engineer)', text: 'ولهذا لا نبدأ بالسؤال «كم نكبر الذيل؟» بل «ما الهامش الساكن (Static Margin) الذي نحتاجه؟». الحجم يأتي بعد الشرط، لا قبله.', tone: 'chief' },
      ],
    },
    { type: 'heading', text: 'الجسم والقمرة (Fuselage & Cabin): حيث يُدفع ثمن الشكل', sub: 'كل نافذة وكل زاوية حادة تضيف كبحاً طفيلياً (Parasite Drag) لا ينتج رفعاً.' },
    {
      type: 'prose',
      html: '<p>الجسم (Fuselage) لا ينتج رفعاً مفيداً في هذا النموذج، لكنه ينتج كبحاً (Drag). الحلّال يبني معامل الكبح الطفيلي (Zero-Lift / Parasite Drag Coefficient, C_D0) من مجموع مساهمات: الجسم (Fuselage)، الجناح (Wing)، الذيل (Tail)، العجلات (Landing Gear)، والزجاج الأمامي (Windshield). الطائرة هنا ذات عجلات ثابتة غير قابلة للسحب (Fixed / Non-retractable Landing Gear)، وهذا قرار تصميمي واضح: بساطة ووزن أقل مقابل كبح أكبر. في الفصل السابع ستفصل هذه المساهمات وترى أيها الأكبر.</p>',
    },
    {
      type: 'lab',
      title: 'غيّر شكل الجناح (Wing Planform)، لا أرقامه فقط',
      intro: 'غيّر الباع (Wingspan) أولاً. المساحة (Area) ثابتة، لذا سيتغيّر الوتران (Chords) تلقائياً. راقب مخطط الجناح قبل أن تنظر إلى لوحة النتائج.',
      params: [
        { key: 'span_m', label: 'الباع (Wingspan)', symbol: 'b', unit: 'm', min: 8, max: 14, step: 0.1, decimals: 1 },
        { key: 'taper_ratio', label: 'نسبة التضييق (Taper Ratio)', symbol: 'λ', unit: '—', min: 0.3, max: 1, step: 0.01, decimals: 2 },
        { key: 'dihedral_deg', label: 'زاوية الرفع الجانبي / ثنائي السطح (Dihedral Angle)', symbol: 'Γ', unit: 'deg', min: -5, max: 8, step: 0.1, decimals: 1, hint: 'تؤثر على الثبات الجانبي (Lateral Stability)، ولا تدخل حالياً في حساب الرفع الأساسي.' },
      ],
      note: 'تغيير الباع (Span) مع تثبيت المساحة (Area) يغيّر الاستطالة (Aspect Ratio) والتوزيع، وليس المساحة المرجعية. هذا فرق جوهري بين «جناح عريض (Wide Chord)» و«جناح طويل (High Span)».',
    },
    {
      type: 'results',
      title: 'هندسة الجناح الحالية (Current Wing Geometry)',
      metrics: [
        { label: 'الباع (Wingspan)', symbol: 'b', unit: 'm', digits: 2, accent: 'accent', value: (c) => c.config.span_m },
        { label: 'المساحة (Area)', symbol: 'S', unit: 'm²', digits: 2, accent: 'lift', value: (c) => c.config.area_m2 },
        { label: 'الاستطالة (Aspect Ratio)', symbol: 'AR', digits: 3, accent: 'accent', value: (c) => c.derived.aspectRatio },
        { label: 'وتر الجذر (Root Chord)', symbol: 'c_r', unit: 'm', digits: 3, value: (c) => c.output.wing.c_r },
        { label: 'وتر الطرف (Tip Chord)', symbol: 'c_t', unit: 'm', digits: 3, value: (c) => c.output.wing.c_t },
        { label: 'الوتر المتوسط (MAC)', symbol: 'MAC', unit: 'm', digits: 3, value: (c) => c.output.wing.mac },
        { label: 'السماكة النسبية (Thickness Ratio)', symbol: 't/c', digits: 3, value: (c) => c.config.thickness_ratio },
        { label: 'معامل الرفع (Lift Coefficient)', symbol: 'C_L', digits: 4, accent: 'lift', value: (c) => c.output.cl },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'كيف يتحدث النموذج ثلاثي الأبعاد مع الحلّال؟',
      html: '<p>النموذج ثلاثي الأبعاد (3D Model) يُبنى إجرائياً من نفس المدخلات، لذا يعيد المحرك بناء هندسة الجناح وحساب الشبيكة الدوامية (VLM) مباشرة عند تحريك المؤشرات لتعكس الطائرة والرسوم القيم الجديدة فوراً.</p>',
    },
    {
      type: 'quiz',
      question: 'ثبّتنا المساحة المرجعية (Reference Area) وزدنا الباع (Wingspan). ما التغيّر الأكثر مباشرة على الأيروديناميك (Aerodynamics)؟',
      options: [
        'تزداد المساحة المرجعية فيزداد الرفع تلقائياً.',
        'تنخفض الاستطالة (Aspect Ratio) فيزداد الكبح المستحث (Induced Drag).',
        'تزداد الاستطالة (Aspect Ratio) فينخفض الكبح المستحث (Induced Drag) عند نفس معامل الرفع (Lift Coefficient).',
        'لا يتغيّر شيء لأن الرفع يعتمد على المساحة فقط.',
      ],
      answer: 2,
      explain: 'الاستطالة (Aspect Ratio) AR = b²/S. زيادة الباع (Span) مع تثبيت S ترفع AR، والكبح المستحث (Induced Drag) يتناسب عكسياً معها. الرفع عند نفس CL لا يتغيّر لأن S ثابتة.',
    },
    {
      type: 'summary',
      points: [
        'الجناح (Wing) ينتج الرفع (Lift)، والذيل (Empennage) يوازن العزم (Moment)، والجسم (Fuselage) يحمل ويكبح، والمروحة (Propeller) تدفع.',
        'مساحة الجناح (Wing Area) تُشتق من الباع (Wingspan) والوترين (Root & Tip Chords)، والحلّال يستخدم نفس المساحة في كل حساب.',
        'الذيل الأفقي (Horizontal Tail) قد ينتج رفعاً سالباً (Downforce)، وهذا ثمن الثبات الطولي (Longitudinal Stability).',
        'العجلات الثابتة (Fixed Landing Gear) والقمرة (Cabin) والزجاج (Windshield) تضيف كبحاً طفيلياً (Parasite Drag) بلا رفع مقابل.',
        'تغيير الباع (Wingspan) مع تثبيت المساحة يغيّر الاستطالة (Aspect Ratio) والتوزيع، لا المساحة.',
      ],
    },
  ],
};
