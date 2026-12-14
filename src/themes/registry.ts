import type { ThemeDefinition } from './engine'

import { buildTheme } from './engine'
import { palettes } from './palettes'

export const themes = Object.fromEntries(
  Object.entries(palettes).map(([key, spec]) => [key, buildTheme(spec)]),
) as Record<keyof typeof palettes, ThemeDefinition>

export type ThemeKey = keyof typeof palettes
