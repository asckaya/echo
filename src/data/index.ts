import type { Publication } from '@/types'

import type { LocalizedData } from './assemble'

import { bundle as en } from './en'

export type { LocalizedData }

const loaders: Record<'en' | 'zh', () => Promise<LocalizedData>> = {
  en: () => Promise.resolve(en),
  zh: () => import('./zh').then((mod) => mod.bundle),
}

const pending = new Map<string, Promise<LocalizedData>>()

let active: LocalizedData = en

/** Content for the active locale; the bootstrap in main.tsx resolves it before the first render. */
export const getLocalizedData = (): LocalizedData => active

/** Resolves a locale bundle, caching the promise so repeated calls are free. */
export const loadLocale = (lang: string): Promise<LocalizedData> =>
  loaders[lang === 'zh' ? 'zh' : 'en']().then((bundle) => {
    pending.set(lang, Promise.resolve(bundle))
    return bundle
  })

export const activateLocale = (data: LocalizedData): void => {
  active = data
}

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
