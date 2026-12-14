import type { ThemeDefinition } from './engine'

import { themes } from './registry'
import { useUiStore } from './store'

export type { Category, CatTheme, CSSVarTokens, TerminalColors, ThemeDefinition, ThemeSpec } from './engine'
export type { ThemeKey } from './registry'

export { themes } from './registry'
export { ThemeInjector } from './ThemeInjector'

export const useActiveTheme = (): ThemeDefinition => themes[useUiStore((state) => state.currentThemeKey)]

export const useThemeContext = () => {
  const currentThemeKey = useUiStore((state) => state.currentThemeKey)
  const setTheme = useUiStore((state) => state.setTheme)
  return { activeTheme: themes[currentThemeKey], currentThemeKey, setTheme }
}
