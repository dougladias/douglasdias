export type ExperienceKey = 'dourado' | 'globoo' | 'freelance'

export interface ExperienceItem {
  key: ExperienceKey
  company: string
  period: string
  tags: string[]
  bullets: number
}

export const experience: ExperienceItem[] = [
  { key: 'dourado', company: 'Dourado Cash (BDM Digital)', period: '02/2026 – 12/2026', tags: ['React Native', 'Expo', 'Blockchain'], bullets: 4 },
  { key: 'globoo', company: 'Globoo.io (Banco Digital e Exchange)', period: '01/2025 – 12/2025', tags: ['Angular', 'NestJS', 'AWS'], bullets: 4 },
  { key: 'freelance', company: 'Freelancer', period: 'Freelance', tags: ['Marketplace', 'Sistemas administrativos', 'Three.js'], bullets: 3 },
]
