/**
 * Book table of contents. Add a chapter folder + one entry here and it appears
 * in navigation. Content itself is lazy-loaded by ChapterRegistry.
 */
export interface ChapterMeta {
  id: string;
  number: number;
  part: string;
  title: string;
  kicker: string;
}

export const PARTS = [
  'الجزء الأول · أساسيات هندسة الطيران (Aerospace Engineering Fundamentals)',
  'الجزء الثاني · أسس الديناميكا الهوائية (Aerodynamics Foundations)',
  'الجزء الثالث · تصميم الجناح (Wing Design)',
  'الجزء الرابع · طريقة الشبيكة الدوامية (Vortex Lattice Method)',
  'الجزء الخامس · تطبيقات التصميم (Design Applications)',
] as const;

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'chapter-01',
    number: 1,
    part: PARTS[0],
    kicker: 'نقطة البداية',
    title: 'قوى الطيران الأربع (Four Forces of Flight)',
  },
  {
    id: 'chapter-02',
    number: 2,
    part: PARTS[0],
    kicker: 'جولة في الحظيرة (Hangar)',
    title: 'الطائرة وأجزاؤها (Aircraft & Components)',
  },
  {
    id: 'chapter-03',
    number: 3,
    part: PARTS[0],
    kicker: 'لغة المهندسين',
    title: 'نظام الإحداثيات وزاوية الهجوم (Coordinate System & Angle of Attack)',
  },
  {
    id: 'chapter-04',
    number: 4,
    part: PARTS[1],
    kicker: 'الهواء ليس فراغًا',
    title: 'الغلاف الجوي والضغط الديناميكي (Atmosphere & Dynamic Pressure)',
  },
  {
    id: 'chapter-05',
    number: 5,
    part: PARTS[2],
    kicker: 'هندسة الجناح (Wing Geometry)',
    title: 'المساحة والباع والاستطالة (Area, Span & Aspect Ratio)',
  },
  {
    id: 'chapter-06',
    number: 6,
    part: PARTS[1],
    kicker: 'كيف يُصنع الرفع (Lift)',
    title: 'الرفع والانهيار (Lift & Stall)',
  },
  {
    id: 'chapter-07',
    number: 7,
    part: PARTS[1],
    kicker: 'ثمن الطيران',
    title: 'الكبح وقطبية الكبح (Drag & Drag Polar)',
  },
  {
    id: 'chapter-08',
    number: 8,
    part: PARTS[3],
    kicker: 'الحلّال (Solver)',
    title: 'طريقة الشبيكة الدوامية (Vortex Lattice Method)',
  },
  {
    id: 'chapter-09',
    number: 9,
    part: PARTS[3],
    kicker: 'توازن الطائرة (Equilibrium)',
    title: 'مركز الثقل والاستقرار (Center of Gravity & Stability)',
  },
  {
    id: 'chapter-10',
    number: 10,
    part: PARTS[4],
    kicker: 'المختبر المفتوح',
    title: 'مشروع التصميم المتكامل (Integrated Design Project)',
  },
];

export function chapterMeta(id: string): ChapterMeta {
  return CHAPTERS.find((c) => c.id === id) ?? CHAPTERS[0];
}

export function chapterIndex(id: string): number {
  const i = CHAPTERS.findIndex((c) => c.id === id);
  return i < 0 ? 0 : i;
}
