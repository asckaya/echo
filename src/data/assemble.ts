import type { z } from 'zod'

import type { About, ProjectItem, Publication } from '@/types'

import {
  AboutFrontmatterSchema,
  AwardsJsonSchema,
  ExperienceJsonSchema,
  LogosJsonSchema,
  NewsJsonSchema,
  ProjectFrontmatterSchema,
  PublicationFrontmatterSchema,
  ResearchSchema,
  SiteConfigSchema,
  TalksJsonSchema,
  TeachingJsonSchema,
} from '@/schemas'
import { withBase } from '@/utils/asset'

export interface MdxModule {
  default: React.ComponentType
  frontmatter?: Record<string, unknown>
}

interface Inputs {
  files: {
    about: Record<string, unknown>
    articles: Record<string, unknown>
    projects: Record<string, unknown>
    publications: Record<string, unknown>
  }
  json: Record<string, unknown>
  label: string
}

const parse = <T>(schema: z.ZodType<T>, data: unknown, label: string): T => {
  const result = schema.safeParse(data)
  if (!result.success) {
    throw new Error(`[Echo] Content validation failed — ${label}:\n${JSON.stringify(result.error.issues, null, 2)}`)
  }
  return result.data
}

const collect = <T extends Record<string, unknown>>(
  modules: Record<string, unknown>,
  schema: z.ZodType<T>,
  label: string,
) =>
  Object.entries(modules).map(([path, m]) => {
    const mod = m as MdxModule
    const file = path.split('/').pop() ?? path
    return {
      ...parse(schema, mod.frontmatter ?? {}, `${label} (${file})`),
      Content: mod.default,
      slug: file.replace(/\.mdx$/, ''),
    }
  }) as (T & { Content: React.ComponentType; slug: string })[]

export const assemble = ({ files, json: raw, label }: Inputs) => {
  const siteConfig = parse(SiteConfigSchema, raw.site, `site.json [${label}]`)
  const experience = parse(ExperienceJsonSchema, raw.exp, `experience.json [${label}]`)
  const logos = parse(LogosJsonSchema, raw.logos, `logos.json [${label}]`)
  const social = siteConfig.social ?? {}
  const terminal = siteConfig.terminal ?? {}
  const branding = siteConfig.branding ?? {}
  const features = siteConfig.features ?? {}
  const contact = siteConfig.contact ?? {}

  const navItems = [
    { labelKey: 'nav.home', path: '/' },
    ...(features.publications ? [{ labelKey: 'nav.publications', path: '/publications' }] : []),
    ...(features.experience ? [{ labelKey: 'nav.experience', path: '/experience' }] : []),
    ...(features.projects ? [{ labelKey: 'nav.projects', path: '/projects' }] : []),
    ...(features.articles ? [{ labelKey: 'nav.articles', path: '/articles' }] : []),
    ...(features.guide ? [{ labelKey: 'nav.guide', path: '/guide' }] : []),
    ...(features.about ? [{ labelKey: 'nav.about', path: '/about' }] : []),
  ]

  return {
    about: collect(files.about, AboutFrontmatterSchema, `about.mdx [${label}]`)[0] as About,
    articles: collect(files.articles, ProjectFrontmatterSchema, `articles [${label}]`) as ProjectItem[],
    awards: parse(AwardsJsonSchema, raw.awards, `awards.json [${label}]`),
    experience: { education: experience.education, reviewing: experience.reviewing },
    experienceTimeline: experience.timeline,
    githubUsername: social.github.split('/').pop() ?? '',
    heroSocialIcons: (siteConfig.heroSocialIcons ?? []).map((item) => ({
      color: item.color,
      href: (social as Record<string, string | undefined>)[item.platform] ?? '',
      icon: item.icon,
      label: item.label,
    })),
    institutionLogos: Object.fromEntries(
      Object.entries(logos).map(([name, url]) => [
        name,
        url.startsWith('/') && !url.startsWith('//') ? withBase(url) : url,
      ]),
    ),
    navItems,
    news: parse(NewsJsonSchema, raw.news, `news.json [${label}]`),
    projects: collect(files.projects, ProjectFrontmatterSchema, `projects [${label}]`) as ProjectItem[],
    publications: collect(files.publications, PublicationFrontmatterSchema, `publications [${label}]`) as Publication[],
    research: parse(ResearchSchema, raw.res, `research.json [${label}]`),
    siteConfig,
    siteOwner: {
      branding: {
        authorLink: branding.authorLink ?? 'https://github.com/asckaya',
        authorName: branding.authorName ?? 'Ascka',
        repoUrl: branding.repoUrl ?? 'https://github.com/asckaya/Echo',
        siteName: branding.siteName ?? 'Echo',
      },
      contact: {
        academicEmail: contact.academicEmail,
        email: contact.email,
        hiringEmail: contact.hiringEmail,
        linkedin: social.linkedin,
        location: contact.location,
      },
      name: siteConfig.name,
      rotatingSubtitles: terminal.rotatingSubtitles ?? [],
      skills: terminal.skills ?? [],
      social,
      terminalHostname: terminal.hostname ?? 'hello',
      terminalPrompt: terminal.prompt ?? '$',
      terminalUsername: terminal.username ?? 'guest',
      timezone: terminal.timezone ?? 'UTC',
    },
    talks: parse(TalksJsonSchema, raw.talks, `talks.json [${label}]`),
    teaching: parse(TeachingJsonSchema, raw.teach, `teaching.json [${label}]`),
  }
}


export type LocalizedData = ReturnType<typeof assemble>
