import { Activity, BarChart3, Bot, Brain, Globe, type LucideIcon, Wrench } from 'lucide-react'

import type { ProjectItem } from '@/types'

export type Category = ProjectItem['category']
export interface CatTheme {
  bg: string
  border: string
  cmd: string
  color: string
  glow: string
  icon: (() => null) | LucideIcon
  label: string
}

export interface CSSVarTokens {
  '--accent-color': string
  '--accent-light': string
  '--bg-color': string
  '--border-color': string
  '--card-bg': string
  '--header-bg': string
  '--hover-color': string
  '--secondary-text': string
  '--text-color': string
}

export interface TerminalColors {
  bg: string
  border: string
  command: string
  error: string
  header: string
  highlight: string
  info: string
  muted: string
  param: string
  prompt: string
  secondary: string
  success: string
  tabBar: string
  text: string
  touchBar: string
  warning: string
}

export interface ThemeDefinition {
  articleCategoryColors: Record<Category, { bg: (dark: boolean) => string; fg: (dark: boolean) => string }>
  categoryThemes: (dark: boolean) => Record<Category, CatTheme>
  cssVars: Record<'dark' | 'light', CSSVarTokens>
  name: string
  publicationVenueColors: Record<
    VenueType,
    { bg: (dark: boolean) => string; fg: (dark: boolean) => string; label: string }
  >
  terminal: { colors: (dark: boolean) => TerminalColors; rainbow: readonly string[] }
}

export interface ThemeSpec {
  accents: Record<Category, [string, string]>
  dark: ModeSpec
  light: ModeSpec
  name: string
  pubLabels?: Partial<Record<VenueType, string>>
  rainbow: readonly string[]
}

export type VenueType = 'conference' | 'default' | 'demo' | 'journal' | 'preprint' | 'workshop'

type CatLook = Pick<CatTheme, 'bg' | 'border' | 'color' | 'glow'>

interface ModeSpec {
  article: number | Record<Category, string>
  cat: Recipe | Record<Category, CatLook>
  colors: readonly string[]
  meta?: Partial<Record<Category, { cmd?: string; icon?: null; label?: string }>>
  pub: number | Partial<Record<VenueType, { bg: string; fg: string }>>
  vars?: Partial<CSSVarTokens>
}

interface Recipe {
  bg: number
  border: 'color' | number
  glow: number
}

export const CATEGORIES: Category[] = ['data', 'healthcare', 'nlp', 'robotics', 'tooling', 'web-app']

const CAT_META: Record<Category, Pick<CatTheme, 'cmd' | 'icon' | 'label'>> = {
  data: { cmd: '$ jupyter execute', icon: BarChart3, label: 'DATA / ML' },
  healthcare: { cmd: '$ python recommend.py', icon: Activity, label: 'HEALTHCARE' },
  nlp: { cmd: '$ python train.py', icon: Brain, label: 'NLP / AI' },
  robotics: { cmd: '$ ros2 launch planner', icon: Bot, label: 'ROBOTICS' },
  tooling: { cmd: '$ make install', icon: Wrench, label: 'TOOLING' },
  'web-app': { cmd: '$ npm run dev', icon: Globe, label: 'WEB / APP' },
}

export const TERMINAL_KEYS: (keyof TerminalColors)[] = [
  'bg',
  'border',
  'command',
  'error',
  'header',
  'highlight',
  'info',
  'muted',
  'param',
  'prompt',
  'secondary',
  'success',
  'tabBar',
  'text',
  'touchBar',
  'warning',
]

const VENUES: VenueType[] = ['conference', 'default', 'demo', 'journal', 'preprint', 'workshop']

const VENUE_LABELS: Record<VenueType, string> = {
  conference: 'CONFERENCE',
  default: 'PUBLICATION',
  demo: 'DEMO TRACK',
  journal: 'JOURNAL',
  preprint: 'PREPRINT',
  workshop: 'WORKSHOP',
}

const rgb = (color: string) => [0, 2, 4].map((i) => parseInt(color.replace('#', '').slice(i, i + 2), 16))

export const rgba = (color: string, a: number) => `rgba(${rgb(color).join(', ')}, ${a.toString()})`

const terminalOf = (colors: readonly string[]) =>
  Object.fromEntries(TERMINAL_KEYS.map((k, i) => [k, colors[i]])) as unknown as TerminalColors

const varsOf = (colors: readonly string[], dark: boolean): Record<keyof CSSVarTokens, string> => {
  const t = terminalOf(colors)
  const accent = t.command
  return {
    '--accent-color': accent,
    '--accent-light': rgba(accent, dark ? 0.15 : 0.1),
    '--bg-color': t.bg,
    '--border-color': t.border,
    '--card-bg': t.header,
    '--header-bg': t.header,
    '--hover-color': t.header,
    '--secondary-text': t.secondary,
    '--text-color': t.text,
  }
}

export const buildTheme = (spec: ThemeSpec): ThemeDefinition => {
  const modes = { dark: spec.dark, light: spec.light }
  const terminal = {
    dark: terminalOf(spec.dark.colors),
    light: terminalOf(spec.light.colors),
  }
  const cssVars = {
    dark: { ...varsOf(spec.dark.colors, true), ...spec.dark.vars },
    light: { ...varsOf(spec.light.colors, false), ...spec.light.vars },
  } as Record<'dark' | 'light', CSSVarTokens>

  const look = (mode: ModeSpec, cat: Category, accent: string): CatLook => {
    if ('bg' in mode.cat) {
      const recipe = mode.cat
      return {
        bg: rgba(accent, recipe.bg),
        border: recipe.border === 'color' ? accent : rgba(accent, recipe.border),
        color: accent,
        glow: rgba(accent, recipe.glow),
      }
    }
    return mode.cat[cat]
  }

  const categoryThemes = (dark: boolean) => {
    const mode = dark ? spec.dark : spec.light
    return Object.fromEntries(
      CATEGORIES.map((cat) => {
        const accent = spec.accents[cat][dark ? 0 : 1]
        const meta = { ...CAT_META[cat], ...mode.meta?.[cat] }
        return [cat, { ...meta, icon: meta.icon ?? (() => null), ...look(mode, cat, accent) }]
      }),
    ) as Record<Category, CatTheme>
  }

  const articleCategoryColors = Object.fromEntries(
    CATEGORIES.map((cat) => {
      const [dark, light] = spec.accents[cat]
      return [
        cat,
        {
          bg: (isDark: boolean) =>
            typeof modes[isDark ? 'dark' : 'light'].article === 'number'
              ? rgba(isDark ? dark : light, modes[isDark ? 'dark' : 'light'].article as number)
              : (modes[isDark ? 'dark' : 'light'].article as Record<Category, string>)[cat],
          fg: (isDark: boolean) => (isDark ? dark : light),
        },
      ]
    }),
  ) as ThemeDefinition['articleCategoryColors']

  const publicationVenueColors = Object.fromEntries(
    VENUES.map((venue) => {
      const label = spec.pubLabels?.[venue] ?? VENUE_LABELS[venue]
      return [
        venue,
        {
          bg: (dark: boolean) => {
            const mode = modes[dark ? 'dark' : 'light']
            return typeof mode.pub === 'number'
              ? rgba(terminal[dark ? 'dark' : 'light'].secondary, mode.pub)
              : (mode.pub[venue]?.bg ?? '')
          },
          fg: (dark: boolean) => {
            const mode = modes[dark ? 'dark' : 'light']
            return typeof mode.pub === 'number'
              ? terminal[dark ? 'dark' : 'light'].secondary
              : (mode.pub[venue]?.fg ?? '')
          },
          label,
        },
      ]
    }),
  ) as ThemeDefinition['publicationVenueColors']

  return {
    articleCategoryColors,
    categoryThemes,
    cssVars,
    name: spec.name,
    publicationVenueColors,
    terminal: {
      colors: (dark: boolean) => terminal[dark ? 'dark' : 'light'],
      rainbow: spec.rainbow,
    },
  }
}
