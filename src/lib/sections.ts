export const SECTION_IDS = ['top', 'about', 'work', 'how', 'journey', 'skills', 'faq', 'ladob', 'contact'] as const;
export type SectionId = (typeof SECTION_IDS)[number];
