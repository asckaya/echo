import type { z } from 'zod'

import type {
  AboutFrontmatterSchema,
  AwardKindSchema,
  AwardSchema,
  ExperienceCategorySchema,
  ExperienceEntrySchema,
  ExperienceJsonSchema,
  JourneyPhaseSchema,
  NewsItemSchema,
  NewsLinkSchema,
  ProjectCategorySchema,
  ProjectFrontmatterSchema,
  ProjectLinkSchema,
  ProjectStatusSchema,
  PublicationFrontmatterSchema,
  ResearchSchema,
  RoleTypeSchema,
  SiteConfigSchema,
  SkillSchema,
  TalkSchema,
  TeachingEntrySchema,
  VenueTypeSchema,
} from '@/schemas'

export type About = z.infer<typeof AboutFrontmatterSchema> & {
  Content?: React.ComponentType
  slug?: string
}

export type Award = z.infer<typeof AwardSchema>

export type AwardKind = z.infer<typeof AwardKindSchema>

export type ExperienceCategory = z.infer<typeof ExperienceCategorySchema>

export type ExperienceEntry = z.infer<typeof ExperienceEntrySchema>

export type ExperienceJson = z.infer<typeof ExperienceJsonSchema>

export type JourneyPhase = z.infer<typeof JourneyPhaseSchema>

export type NewsItem = z.infer<typeof NewsItemSchema>

export type NewsLink = z.infer<typeof NewsLinkSchema>

export type ProjectCategory = z.infer<typeof ProjectCategorySchema>

export type ProjectItem = z.infer<typeof ProjectFrontmatterSchema> & {
  Content?: React.ComponentType
  slug: string
}

export type ProjectLink = z.infer<typeof ProjectLinkSchema>

export type ProjectStatus = z.infer<typeof ProjectStatusSchema>

export type Publication = z.infer<typeof PublicationFrontmatterSchema> & {
  Content?: React.ComponentType
  slug: string
}

export type Research = z.infer<typeof ResearchSchema>

export type RoleType = z.infer<typeof RoleTypeSchema>

export type SiteConfig = z.infer<typeof SiteConfigSchema>

export type Skill = z.infer<typeof SkillSchema>

export type Talk = z.infer<typeof TalkSchema>

export type TeachingEntry = z.infer<typeof TeachingEntrySchema>

export type VenueType = z.infer<typeof VenueTypeSchema>
