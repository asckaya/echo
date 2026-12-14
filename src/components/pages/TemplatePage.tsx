import type { ComponentType, LazyExoticComponent } from 'react'

import { lazy } from 'react'

const PAGES: Record<string, LazyExoticComponent<ComponentType>> = {
  about: lazy(() => import('@/components/pages/AboutPage')),
  articles: lazy(() => import('@/components/pages/Articles')),
  experience: lazy(() => import('@/components/pages/Experience')),
  home: lazy(() => import('@/components/pages/Home')),
  projects: lazy(() => import('@/components/pages/Projects')),
  publications: lazy(() => import('@/components/pages/Publications')),
}

export function TemplatePage({ pageKey }: { pageKey: string }) {
  const Page = PAGES[pageKey] as LazyExoticComponent<ComponentType> | undefined
  return Page ? <Page /> : null
}
