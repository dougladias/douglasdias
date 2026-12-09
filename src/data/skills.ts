import {
  siAngular,
  siAnthropic,
  siApachekafka,
  siCapacitor,
  siDocker,
  siExpo,
  siGooglegemini,
  siExpress,
  siGraphql,
  siKubernetes,
  siMariadb,
  siMongodb,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siRabbitmq,
  siReact,
  siRedis,
  siSonarqubeserver,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVite,
  type SimpleIcon,
} from 'simple-icons'

export type SkillCategory = 'frontend' | 'backend' | 'cloud' | 'data' | 'mobile' | 'messaging'

export const categories: SkillCategory[] = ['frontend', 'backend', 'cloud', 'data', 'mobile', 'messaging']

export interface Skill {
  name: string
  category: SkillCategory
  icon?: SimpleIcon
}

export const skills: Skill[] = [
  { name: 'React', category: 'frontend', icon: siReact },
  { name: 'Angular', category: 'frontend', icon: siAngular },
  { name: 'TypeScript', category: 'frontend', icon: siTypescript },
  { name: 'Next.js', category: 'frontend', icon: siNextdotjs },
  { name: 'Three.js', category: 'frontend', icon: siThreedotjs },
  { name: 'Vite', category: 'frontend', icon: siVite },
  { name: 'Tailwind CSS', category: 'frontend', icon: siTailwindcss },
  { name: 'Node.js', category: 'backend', icon: siNodedotjs },
  { name: 'NestJS', category: 'backend', icon: siNestjs },
  { name: 'Express', category: 'backend', icon: siExpress },
  { name: 'GraphQL', category: 'backend', icon: siGraphql },
  { name: 'Java', category: 'backend', icon: siOpenjdk },
  { name: 'AWS', category: 'cloud' },
  { name: 'Docker', category: 'cloud', icon: siDocker },
  { name: 'Kubernetes', category: 'cloud', icon: siKubernetes },
  { name: 'SonarQube', category: 'cloud', icon: siSonarqubeserver },
  { name: 'PostgreSQL', category: 'data', icon: siPostgresql },
  { name: 'MariaDB', category: 'data', icon: siMariadb },
  { name: 'MongoDB', category: 'data', icon: siMongodb },
  { name: 'Redis', category: 'data', icon: siRedis },
  { name: 'Gemini API', category: 'data', icon: siGooglegemini },
  { name: 'Claude API', category: 'data', icon: siAnthropic },
  { name: 'React Native / Expo', category: 'mobile', icon: siExpo },
  { name: 'Capacitor', category: 'mobile', icon: siCapacitor },
  { name: 'RabbitMQ', category: 'messaging', icon: siRabbitmq },
  { name: 'Kafka', category: 'messaging', icon: siApachekafka },
]
