export const profile = {
  name: 'Myrzabek Satybaldinov',
  university: 'Kazakh-British Technical University',
  universityShort: 'KBTU',
  program: 'Computer Systems and Software',
  programAbbreviation: 'CSS / VT&PO',
  github: 'https://github.com/sattaruly-myz',
  username: 'sattaruly-myz',
  email: 'myrzabeksatybaldinov23@gmail.com',
  telegram: '@Mr_MIK0',
  telegramUrl: 'https://t.me/Mr_MIK0',
  year: new Date().getFullYear(),
  heroPhoto: 'assets/myrzabek-outdoors.jpg',
  secondaryPhoto: 'assets/myrzabek-portrait.jpg',
}

export const educationIds = ['gymnasium', 'dostyq', 'kbtuMcm', 'kbtuCss'] as const
export type EducationId = (typeof educationIds)[number]

export const projectIds = ['portfolio', 'adsPrep', 'pp2', 'pp1', 'aiSafety', 'desmos'] as const
export type ProjectId = (typeof projectIds)[number]
export type ProjectStatus = 'personal' | 'inProgress' | 'coursework' | 'creative'

export const projects: {
  id: ProjectId
  repository?: string
  href?: string
  liveHref?: string
  technologies: string[]
  status: ProjectStatus
}[] = [
  { id: 'portfolio', repository: 'personal-portfolio', href: 'https://github.com/sattaruly-myz/personal-portfolio', technologies: ['React', 'TypeScript', 'Vite'], status: 'personal' },
  { id: 'adsPrep', repository: 'ads-prep', href: 'https://github.com/sattaruly-myz/ads-prep', technologies: ['C++', 'Git', 'Markdown'], status: 'inProgress' },
  { id: 'pp2', repository: 'PP2-PYTHON', href: 'https://github.com/sattaruly-myz/PP2-PYTHON', technologies: ['Python', 'Pygame', 'PostgreSQL'], status: 'coursework' },
  { id: 'pp1', repository: 'labs-pp1', href: 'https://github.com/sattaruly-myz/labs-pp1', technologies: ['C++', 'STL'], status: 'coursework' },
  { id: 'aiSafety', repository: 'AI-Safety-Course', href: 'https://github.com/sattaruly-myz/AI-Safety-Course', technologies: ['Python', 'LLM evaluation'], status: 'coursework' },
  { id: 'desmos', technologies: ['Desmos', 'Equations', 'Functions'], status: 'creative' },
]

export const learningEvidence = [
  { id: 'pp1' as const, href: 'https://github.com/sattaruly-myz/labs-pp1' },
  { id: 'pp2' as const, href: 'https://github.com/sattaruly-myz/PP2-PYTHON' },
]
export type LearningId = (typeof learningEvidence)[number]['id']

// The portrait and contact routes were supplied for public presentation by the owner.
// Keep project descriptions within the scope of the owner's prompt and repository evidence.
export const contentTodos = [
  'TODO: Add the public Desmos graph URL or original graph image if the owner wants a preview.',
  'TODO: Verify the final deployed URL after the owner uploads the current build.',
]
