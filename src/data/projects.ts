export interface Project {
  slug: string
  key: 'p1' | 'p2' | 'p4'
  title: string
  tags: string[]
  image?: string
  code?: string
  live?: string
}

export const projects: Project[] = [
  { slug: 'pdv', key: 'p4', title: 'PDV', tags: ['Next.js', 'Tailwind CSS', 'Java', 'PostgreSQL'], image: '/projects/pdv-catalogo.png' },
  { slug: 'serra-da-nevoa', key: 'p1', title: 'Serra da Névoa', tags: ['Godot', 'C#'], image: '/projects/serra-da-nevoa.png' },
  { slug: 'landing-saas-3d', key: 'p2', title: 'Landing Page SaaS 3D', tags: ['Next.js', 'Three.js', 'i18next', 'Tailwind CSS'], image: '/projects/landing-3d.png' },
]
