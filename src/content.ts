export const profile = {
  name: 'Myrzabek Satybaldinov',
  university: 'Kazakh-British Technical University',
  universityShort: 'KBTU',
  direction: 'VT&PO',
  yearOfStudy: 2,
  github: 'https://github.com/sattaruly-myz',
  username: 'sattaruly-myz',
  year: new Date().getFullYear(),
}

export const educationIds = ['gymnasium', 'dostyq', 'kbtu'] as const
export type EducationId = (typeof educationIds)[number]

export const projectIds = ['adsPrep', 'pp2', 'aiSafety', 'pp1'] as const
export type ProjectId = (typeof projectIds)[number]

export const projects: { id: ProjectId; repository: string; href: string; technologies: string[]; status: 'inProgress' | 'coursework' }[] = [
  { id: 'adsPrep', repository: 'ads-prep', href: 'https://github.com/sattaruly-myz/ads-prep', technologies: ['C++', 'Git', 'Markdown'], status: 'inProgress' },
  { id: 'pp2', repository: 'PP2-PYTHON', href: 'https://github.com/sattaruly-myz/PP2-PYTHON', technologies: ['Python', 'PostgreSQL', 'Pygame'], status: 'coursework' },
  { id: 'aiSafety', repository: 'AI-Safety-Course', href: 'https://github.com/sattaruly-myz/AI-Safety-Course', technologies: ['Python', 'LLM evaluation'], status: 'coursework' },
  { id: 'pp1', repository: 'labs-pp1', href: 'https://github.com/sattaruly-myz/labs-pp1', technologies: ['C++', 'STL'], status: 'coursework' },
]

export const learningEvidence = [
  { id: 'pp1' as const, href: 'https://github.com/sattaruly-myz/labs-pp1' },
  { id: 'pp2' as const, href: 'https://github.com/sattaruly-myz/PP2-PYTHON' },
]
export type LearningId = (typeof learningEvidence)[number]['id']

// TODO: Add verified non-grade achievements, extracurricular activities, and any
// completed KBTU subjects the owner wants to publish. Do not show these as claims
// until the owner supplies the facts and confirms they are public.
export const contentTodos = [
  'TODO: Confirm non-grade achievements suitable for public display, or confirm none should be listed.',
  'TODO: Confirm extracurricular activities suitable for public display, or confirm none should be listed.',
  'TODO: Confirm official completed-subject names at KBTU if they should appear separately from coursework repositories.',
  'TODO: Confirm whether a public launch date and InfinityFree URL should be added after deployment.',
]
