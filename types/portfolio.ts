export type SocialPlatform = "email" | "github" | "linkedin"

export type ProjectStatus =
  | "Completed project"
  | "In progress"
  | "MVP / academic development"
  | "Baseline experiment"

export type EvidenceStatus = "verified" | "verification-required"

export type CredentialType = "specialization" | "course"

export interface CtaLink {
  readonly label: string
  readonly href: string
}

export interface Profile {
  readonly fullName: string
  readonly displayName: string
  readonly primaryRole: string
  readonly supportingRole: string
  readonly university: string
  readonly gpa: string
  readonly location: string
  readonly email: string
  readonly tagline: string
  readonly shortBio: string
  readonly longBio: string
}

export interface SocialLink {
  readonly platform: SocialPlatform
  readonly label: string
  readonly href: string
  readonly external: boolean
}

export interface HeroContent {
  readonly eyebrow: string
  readonly headline: string
  readonly description: string
  readonly primaryCta: CtaLink
  readonly secondaryCta: CtaLink
}

export interface HeroMetric {
  readonly value: string
  readonly label: string
}

export interface ProjectMetric {
  readonly label: string
  readonly value: string
}

export interface PortfolioProject {
  readonly id: string
  readonly slug: string
  readonly title: string
  readonly category: string
  readonly status: ProjectStatus
  readonly period?: string
  readonly headline: string
  readonly purpose: string
  readonly problem?: string
  readonly solution: string
  readonly role: string
  readonly result: string
  readonly highlights: readonly string[]
  readonly technologies: readonly string[]
  readonly metrics?: readonly ProjectMetric[]
  readonly repository?: string
}

export interface Experience {
  readonly id: string
  readonly title: string
  readonly organization: string
  readonly period: string
  readonly summary: string
  readonly highlights: readonly string[]
  readonly technologies: readonly string[]
}

export interface Education {
  readonly id: string
  readonly institution: string
  readonly program: string
  readonly gpa: string
  readonly location: string
  readonly focus: readonly string[]
}

export interface ResearchPublication {
  readonly id: string
  readonly title: string
  readonly role: string
  readonly publisher: string
  readonly series: string
  readonly published: string
  readonly pages: string
  readonly doi: string
  readonly href: string
  readonly summary: string
}

export interface Achievement {
  readonly id: string
  readonly title: string
  readonly period: string
  readonly evidenceStatus: EvidenceStatus
  readonly href?: string
}

export interface SkillGroup {
  readonly id: string
  readonly title: string
  readonly skills: readonly string[]
}

export interface Credential {
  readonly id: string
  readonly title: string
  readonly displayTitle: string
  readonly issuer: string
  readonly platform: "Coursera"
  readonly issued: string
  readonly type: CredentialType
  readonly credentialUrl: string
  readonly category: string
  readonly skills: readonly string[]
}

export interface PortfolioData {
  readonly profile: Profile
  readonly socialLinks: readonly SocialLink[]
  readonly hero: HeroContent
  readonly heroMetrics: readonly HeroMetric[]
  readonly projects: readonly PortfolioProject[]
  readonly experience: readonly Experience[]
  readonly education: readonly Education[]
  readonly research: readonly ResearchPublication[]
  readonly achievements: readonly Achievement[]
  readonly skillGroups: readonly SkillGroup[]
  readonly featuredCredentials: readonly Credential[]
}
