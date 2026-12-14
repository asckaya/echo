import type { z } from 'zod'

import awardsEn from '@content/awards.json'
import expEn from '@content/experience.json'
import logosEn from '@content/logos.json'
import newsEn from '@content/news.json'
import resEn from '@content/research.json'
import siteEn from '@content/site.json'
import talksEn from '@content/talks.json'
import teachEn from '@content/teaching.json'
import awardsZh from '@content/zh/awards.json'
import expZh from '@content/zh/experience.json'
import logosZh from '@content/zh/logos.json'
import newsZh from '@content/zh/news.json'
import resZh from '@content/zh/research.json'
import siteZh from '@content/zh/site.json'
import talksZh from '@content/zh/talks.json'
import teachZh from '@content/zh/teaching.json'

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

const md = {
  en: {
    about: import.meta.glob('@content/about.mdx', { eager: true }),
    articles: import.meta.glob('@content/articles/*.mdx', { eager: true }),
    projects: import.meta.glob('@content/projects/*.mdx', { eager: true }),
    publications: import.meta.glob('@content/publications/*.mdx', { eager: true }),
  },
  zh: {
    about: import.meta.glob('@content/zh/about.mdx', { eager: true }),
    articles: import.meta.glob('@content/zh/articles/*.mdx', { eager: true }),
    projects: import.meta.glob('@content/zh/projects/*.mdx', { eager: true }),
    publications: import.meta.glob('@content/zh/publications/*.mdx', { eager: true }),
  },
}

const json = {
  en: {
    awards: awardsEn,
    exp: expEn,
    logos: logosEn,
    news: newsEn,
    res: resEn,
    site: siteEn,
    talks: talksEn,
    teach: teachEn,
  },
  zh: {
    awards: awardsZh,
    exp: expZh,
    logos: logosZh,
    news: newsZh,
    res: resZh,
    site: siteZh,
    talks: talksZh,
    teach: teachZh,
  },
}

interface MdxModule {
  default: React.ComponentType
  frontmatter?: Record<string, unknown>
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

const build = (lang: 'en' | 'zh') => {
  const [files, raw] = [md[lang], json[lang]]
  const label = lang.toUpperCase()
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

const locales = { en: build('en'), zh: build('zh') }
export const getLocalizedData = (lang: string) => (lang === 'zh' ? locales.zh : locales.en)

export interface PublicationStats {
  byVenue: Record<string, number | undefined>
  byYear: Record<number, number | undefined>
  firstAuthor: number
  total: number
  withCode: number
}

export const getPublicationStats = (publications: Publication[]): PublicationStats => {
  const stats: PublicationStats = {
    byVenue: {},
    byYear: {},
    firstAuthor: 0,
    total: publications.length,
    withCode: 0,
  }
  for (const pub of publications) {
    stats.byYear[pub.year] = (stats.byYear[pub.year] ?? 0) + 1
    if (pub.status !== 'under-review') {
      stats.byVenue[pub.venueType] = (stats.byVenue[pub.venueType] ?? 0) + 1
    }
    if (pub.isFirstAuthor) stats.firstAuthor++
    if (pub.links.code) stats.withCode++
  }
  return stats
}
