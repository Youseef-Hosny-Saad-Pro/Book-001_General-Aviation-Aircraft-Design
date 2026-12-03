import type { ChapterDefinition } from '../../src/systems/chapterTypes.ts';
import { fmt } from '../../src/systems/chapterTypes.ts';

export const chapter: ChapterDefinition = {
  id: 'chapter-05',
  number: 5,
  part: 'الجزء الثالث · تصميم الجناح',
  partLabel: 'الجزء الثالث · تصميم الجناح',
  kicker: 'الفصل الخامس · هندسة الجناح',
  title: 'المساحة والباع والاستطالة',
  subtitle: 'ثلاثة أرقام تحدد شخصية الجناح: كم مساحة يقدّم للهواء، وكم يمتد، وكم نحيفاً يكون.',
  readingMinutes: 14,
  objectives: [
    'حساب مساحة الجناح المخططية من الباع والوترين.',
    'تعريف الاستطالة AR وشرح لماذا ليست مجرد نسبة شكلية.',
    'ربط الاستطالة بالكبح المستحث وكفاءة التوزيع.',
    'حساب الوتر المتوسط MAC ودوره في العزوم.',
    'موازنة الباع مقابل الوزن والمساحة في قرار تصميمي.',
  ],
  preset: {
    alpha_deg: 3.0,
    altitude_m: 2000.0,
    airspeed_ms: 60.0,
  },
  scene: {
    overlays: { forceVectors: false, axes: true, liftRibbon: true, cgNp: true, vlmPanels: false },
    focus: 'wing',
    cameraPreset: 'top',
  },
  blocks: [
    {
      type: 'prose',
      html: '<p>إذا سألت مهندس أيروديناميك عن جناح، فسيبدأ بأربعة أرقام قبل أن ينظر إلى الشكل: المساحة S، الباع b، نسبة التضييق λ، والاستطالة AR. هذه الأرقام لا تصف الجمال، بل تصف كيف يتعامل الجناح مع الهواء. المساحة تحدد كمية الرفع عند ضغط ديناميكي معين، والباع يحدد كيف يتوزع ذلك الرفع، والاستطالة تربط بينهما.</p><p>الاستطالة تحديداً هي الرقم الذي يفسّر لماذا تبدو طائرات الشراع نحيلة جداً وطائرات التدريب قصيرة الجناحين. الطائرة النحيلة تولّد كبحاً مستحثاً أقل عند نفس الرفع، لكنها تدفع ثمناً في الوزن والصلابة والمساحة التخزينية.</p>',
    },
    { type: 'heading', text: 'المساحة: ليست مجرد طول × عرض', sub: 'المساحة المرجعية هي اتفاق اصطلاحي، ويجب أن يكون واضحاً أي مساحة نستخدم.' },
    {
      type: 'prose',
      html: '<p>مساحة الجناح في هذا النموذج هي المساحة المخططية الكاملة، بما في ذلك الجزء الموجود داخل الجسم. هذا اختيار شائع في الحسابات الأولية لأنه يجعل S ثابتة وسهلة التعريف. بعض المراجع تستبعد الجزء المغطى بالجسم، وهذا يغيّر S وAR وCL بنفس النسبة تقريباً. حين تقارن أرقامك بمرجع آخر، تحقق أولاً من تعريف المساحة.</p>',
    },
    {
      type: 'equation',
      block: {
        id: 'eq-area',
        title: 'المساحة والوتر المتوسط',
        tex: String.raw`S=\frac{b}{2}(c_r+c_t) \qquad c_{\text{MAC}}=\frac{2}{3}\,c_r\,\frac{1+\lambda+\lambda^2}{1+\lambda}`,
        vars: [
          { sym: 'S', name: 'المساحة المخططية', unit: 'm²' },
          { sym: 'b', name: 'الباع', unit: 'm' },
          { sym: 'c_r', name: 'وتر الجذر', unit: 'm' },
          { sym: 'c_t', name: 'وتر الطرف', unit: 'm' },
          { sym: '\\lambda', name: 'نسبة التضييق', unit: '—' },
          { sym: 'c_{\\text{MAC}}', name: 'الوتر المتوسط', unit: 'm' },
        ],
        note: 'الوتر المتوسط ليس متوسطاً حسابياً للوترين؛ إنه وتر الجناح المكافئ الذي يعطي نفس عزم الانحناء عند نفس الرفع.',
        live: (ctx) => ({
          substitution: String.raw`c_{\text{MAC}}=\frac{2}{3}\times ${fmt(ctx.output.wing.c_r, 3)}\times\frac{1+${fmt(ctx.config.taper_ratio, 2)}+${fmt(ctx.config.taper_ratio ** 2, 3)}}{1+${fmt(ctx.config.taper_ratio, 2)}}`,
          rows: [
            { label: 'وتر الجذر', sym: 'c_r', value: fmt(ctx.output.wing.c_r, 3), unit: 'm' },
            { label: 'وتر الطرف', sym: 'c_t', value: fmt(ctx.output.wing.c_t, 3), unit: 'm' },
            { label: 'الوتر المتوسط', sym: 'c_{\\text{MAC}}', value: fmt(ctx.output.wing.mac, 3), unit: 'm', accent: 'accent' },
            { label: 'المساحة', sym: 'S', value: fmt(ctx.config.area_m2, 2), unit: 'm²', accent: 'lift' },
          ],
        }),
      },
    },
    { type: 'heading', text: 'الاستطالة: الرقم الذي يفسّر النحافة', sub: 'AR = b²/S. جناحان بنفس المساحة يختلفان جذرياً حسب طول الباع.' },
    {
      type: 'equation',
      block: {
        id: 'eq-ar',
        title: 'الاستطالة والكبح المستحث',
        tex: String.raw`AR=\frac{b^{2}}{S} \qquad C_{D_i}=\frac{C_L^{2}}{\pi\,e\,AR}`,
        vars: [
          { sym: 'AR', name: 'الاستطالة', unit: '—' },
          { sym: 'b', name: 'الباع', unit: 'm' },
          { sym: 'S', name: 'المساحة', unit: 'm²' },
          { sym: 'C_{D_i}', name: 'معامل الكبح المستحث', unit: '—' },
          { sym: 'e', name: 'كفاءة توزيع الرفع', unit: '—' },
        ],
        note: 'الحلّال لا يفترض e مسبقاً؛ يحسب C_Di من الشبيكة الدوامية، ثم يمكن اشتقاق e = C_L²/(π AR C_Di). هذا يجعله أكثر من مجرد تطبيق للمعادلة.',
        live: (ctx) => {
          const e = ctx.output.cdi > 0 ? (ctx.output.cl ** 2) / (Math.PI * ctx.derived.aspectRatio * ctx.output.cdi) : 0;
          return {
            substitution: String.raw`AR=\frac{${fmt(ctx.config.span_m, 2)}^{2}}{${fmt(ctx.config.area_m2, 2)}} = ${fmt(ctx.derived.aspectRatio, 3)}`,
            rows: [
              { label: 'الاستطالة', sym: 'AR', value: fmt(ctx.derived.aspectRatio, 3), unit: '—', accent: 'accent' },
              { label: 'الكبح المستحث', sym: 'C_{D_i}', value: fmt(ctx.output.cdi, 5), unit: '—', accent: 'drag' },
              { label: 'كفاءة التوزيع', sym: 'e', value: fmt(e, 3), unit: '—', accent: 'lift' },
              { label: 'نسبة الرفع للكبح', sym: 'L/D', value: fmt(ctx.output.ld_ratio, 2), unit: '—', accent: 'thrust' },
            ],
          };
        },
      },
    },
    { type: 'chart', chart: 'wingPlanform', title: 'شكل الجناح الحالي من الأعلى', caption: 'نفس المدخلات التي يستخدمها الحلّال. قارن بين جناح قصير عريض وجناح طويل نحيل عند نفس المساحة.' },
    { type: 'heading', text: 'المقايضة: ماذا يحدث عندما نطيل الباع؟', sub: 'كل مكسب في الكبح المستحث له ثمن في الوزن والانحناء.' },
    {
      type: 'table',
      caption: 'أثر زيادة الباع مع تثبيت المساحة',
      headers: ['الكمية', 'الاتجاه', 'السبب'],
      rows: [
        ['الاستطالة AR', 'تزداد', 'AR = b²/S، والباع في البسط مربع'],
        ['الكبح المستحث', 'ينخفض', 'يتناسب عكسياً مع AR عند نفس CL'],
        ['الوتر المتوسط', 'ينخفض', 'نفس المساحة موزعة على باع أطول'],
        ['وزن الجناح', 'يزداد', 'عزم انحناء أكبر يحتاج بنية أقوى'],
        ['الاستجابة للانحراف', 'تتغيّر', 'العزم الجانبي يعتمد على توزيع الرفع'],
        ['المساحة التخزينية', 'تزداد', 'باع أطول يحتاج حظيرة أوسع'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'ملاحظة على الحلّال',
      html: '<p>تغيير الباع مع تثبيت المساحة يجعل الحلّال يشتق وترين جديدين. هذا ليس تعديلاً تجميلياً: توزيع الرفع على الباع يتغيّر فعلياً، لأن الشبيكة الدوامية تعيد بناء لوحاتها على الهندسة الجديدة. إذا لم تتحرك صورة الطائرة بالسرعة المتوقعة، فالسبب عرض بصري وليس حساباً منفصلاً.</p>',
    },
    {
      type: 'dialogue',
      scene: 'ورشة التصميم — لوحة بيضاء عليها ثلاثة جناحات',
      lines: [
        { who: 'م/ نيللي كريم', role: 'مهندسة الأيروديناميك', text: 'هذا الجناح الطويل يعطينا L/D أفضل بـ 1.8. لماذا لا نختاره مباشرة؟', tone: 'aero' },
        { who: 'م/ حسن حسني', role: 'رئيس المهندسين', text: 'لأنك لم تحسب وزن العارضة بعد. الباع الطويل يضاعف عزم الانحناء عند الجذر، والبنية تدفع الثمن بالكيلوغرامات. والسؤال ليس أي جناح يطير أفضل، بل أي جناح يطير أفضل ضمن الوزن المتاح.', tone: 'chief' },
        { who: 'م/ هاني رمزي', role: 'مهندس مبتدئ', text: 'إذن الاستطالة الكبيرة ليست دائماً أفضل.', tone: 'junior' },
        { who: 'م/ حسن حسني', role: 'رئيس المهندسين', text: 'لا شيء في التصميم «دائماً أفضل». كل رقم له نقطة يصبح بعدها عبئاً.', tone: 'chief' },
      ],
    },
    {
      type: 'lab',
      title: 'ابنِ جناحين مختلفين بنفس المساحة',
      intro: 'ثبّت المساحة عند 16 m². اجعل الباع 9 m أولاً، ثم 14 m. سجّل AR وC_Di وL/D في كل حالة قبل أن تغيّر المساحة.',
      params: [
        { key: 'span_m', label: 'الباع', symbol: 'b', unit: 'm', min: 7, max: 16, step: 0.1, decimals: 1 },
        { key: 'area_m2', label: 'المساحة', symbol: 'S', unit: 'm²', min: 10, max: 26, step: 0.1, decimals: 1 },
        { key: 'taper_ratio', label: 'نسبة التضييق', symbol: 'λ', unit: '—', min: 0.25, max: 1, step: 0.01, decimals: 2 },
      ],
      note: 'إذا زدت المساحة والباع معاً بنفس النسبة، تبقى الاستطالة ثابتة تقريباً، لكن الرفع عند نفس CL يزداد. افصل بين المتغيرين.',
    },
    {
      type: 'results',
      title: 'أرقام الجناح',
      metrics: [
        { label: 'الباع', symbol: 'b', unit: 'm', digits: 2, accent: 'accent', value: (c) => c.config.span_m },
        { label: 'المساحة', symbol: 'S', unit: 'm²', digits: 2, accent: 'lift', value: (c) => c.config.area_m2 },
        { label: 'الاستطالة', symbol: 'AR', digits: 3, accent: 'accent', value: (c) => c.derived.aspectRatio },
        { label: 'الوتر المتوسط', symbol: 'MAC', unit: 'm', digits: 3, value: (c) => c.output.wing.mac },
        { label: 'الكبح المستحث', symbol: 'C_Di', digits: 5, accent: 'drag', value: (c) => c.output.cdi },
        { label: 'الكبح الطفيلي', symbol: 'C_D0', digits: 5, accent: 'drag', value: (c) => c.output.cd0 },
        { label: 'L/D', digits: 2, accent: 'thrust', value: (c) => c.output.ld_ratio },
        { label: 'الرفع', symbol: 'L', unit: 'N', digits: 0, accent: 'lift', value: (c) => c.output.lift_n },
      ],
    },
    {
      type: 'quiz',
      question: 'جناحان لهما نفس المساحة: الأول بباع 8 m والثاني بباع 12 m. عند نفس معامل الرفع، أي العبارتين صحيحة؟',
      options: [
        'الأول له استطالة أعلى وكبح مستحث أقل.',
        'الثاني له استطالة أعلى وكبح مستحث أقل، لكن وزنه الهيكلي قد يكون أكبر.',
        'الثاني له كبح مستحث أكبر لأن الباع أطول.',
        'الكبح المستحث لا يعتمد على الباع إطلاقاً.',
      ],
      answer: 1,
      explain: 'AR = b²/S، فالباع الأطول يعطي AR أعلى. وبما أن C_Di = C_L²/(πeAR)، ينخفض الكبح المستحث. لكن الباع الأطول يزيد عزم الانحناء ووزن البنية، وهذه مقايضة تصميمية.',
    },
    {
      type: 'summary',
      points: [
        'المساحة المرجعية اتفاق اصطلاحي، ويجب توحيد تعريفها عند المقارنة بمراجع أخرى.',
        'AR = b²/S يربط الباع بالمساحة، وهو المتحكم الأساسي في الكبح المستحث.',
        'الوتر المتوسط MAC هو وتر الجناح المكافئ لعزم الانحناء، ويُستخدم في حسابات العزوم.',
        'زيادة الباع تخفض الكبح المستحث لكنها ترفع الوزن والانحناء.',
        'الحلّال يحسب C_Di من الشبيكة الدوامية، وليس من معادلة تقريبية ثابتة.',
      ],
    },
  ],
};
