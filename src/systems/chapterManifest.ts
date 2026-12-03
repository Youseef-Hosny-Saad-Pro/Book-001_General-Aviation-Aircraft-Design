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
  'الجزء الأول · أساسيات هندسة الطيران',
  'الجزء الثاني · أسس الديناميكا الهوائية',
  'الجزء الثالث · تصميم الجناح',
  'الجزء الرابع · طريقة الشبيكة الدوامية',
  'الجزء الخامس · تطبيقات التصميم',
] as const;

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'chapter-01',
    number: 1,
    part: PARTS[0],
    kicker: 'نقطة البداية',
    title: 'قوى الطيران الأربع',
  },
  {
    id: 'chapter-02',
    number: 2,
    part: PARTS[0],
    kicker: 'جولة في الحظيرة',
    title: 'الطائرة وأجزاؤها',
  },
  {
    id: 'chapter-03',
    number: 3,
    part: PARTS[0],
    kicker: 'لغة المهندسين',
    title: 'نظام الإحداثيات وزاوية الهجوم',
  },
  {
    id: 'chapter-04',
    number: 4,
    part: PARTS[1],
    kicker: 'الهواء ليس فراغًا',
    title: 'الغلاف الجوي والضغط الديناميكي',
  },
  {
    id: 'chapter-05',
    number: 5,
    part: PARTS[2],
    kicker: 'هندسة الجناح',
    title: 'المساحة والباع والاستطالة',
  },
  {
    id: 'chapter-06',
    number: 6,
    part: PARTS[1],
    kicker: 'كيف يُصنع الرفع',
    title: 'الرفع والانهيار',
  },
  {
    id: 'chapter-07',
    number: 7,
    part: PARTS[1],
    kicker: 'ثمن الطيران',
    title: 'الكبح وقطبية الكبح',
  },
  {
    id: 'chapter-08',
    number: 8,
    part: PARTS[3],
    kicker: 'الحلّال',
    title: 'طريقة الشبيكة الدوامية',
  },
  {
    id: 'chapter-09',
    number: 9,
    part: PARTS[3],
    kicker: 'توازن الطائرة',
    title: 'مركز الثقل والاستقرار',
  },
  {
    id: 'chapter-10',
    number: 10,
    part: PARTS[4],
    kicker: 'المختبر المفتوح',
    title: 'مشروع التصميم المتكامل',
  },
];

export function chapterMeta(id: string): ChapterMeta {
  return CHAPTERS.find((c) => c.id === id) ?? CHAPTERS[0];
}

export function chapterIndex(id: string): number {
  const i = CHAPTERS.findIndex((c) => c.id === id);
  return i < 0 ? 0 : i;
}
