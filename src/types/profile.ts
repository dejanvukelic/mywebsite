export type SkillCategory = 'backend' | 'frontend' | 'infra'

export interface NavLink {
  id: string
  label: string
}

export interface Skill {
  name: string
}

export type PortfolioType = 'E-commerce' | 'Website' | 'Mobile App' | 'In App Game'

export interface PortfolioItem {
  name: string
  description: string
  url: string
  urlText: string
  type: PortfolioType
  tech: string
}

export interface ExperienceItem {
  title: string
  company: string
  period: string
  description: string
  details?: string
  responsibilities?: string
  achievements?: string
  projects?: string
  technologies: string
}
