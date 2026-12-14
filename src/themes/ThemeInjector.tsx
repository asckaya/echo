import { useEffect } from 'react'

import { useColorMode } from '@/hooks/useColorMode'

import { useThemeContext } from './index'
import { applyThemeVars, useUiStore } from './store'

export function ThemeInjector() {
  const { colorMode } = useColorMode()
  const { activeTheme } = useThemeContext()
  const isCrtActive = useUiStore((state) => state.isCrtActive)

  useEffect(() => {
    const isDark = colorMode === 'dark'
    for (const [property, value] of Object.entries(activeTheme.cssVars[colorMode]) as [string, string][]) {
      document.documentElement.style.setProperty(property, value)
    }
    applyThemeVars(activeTheme.terminal.colors(isDark))
  }, [colorMode, activeTheme])

  useEffect(() => {
    document.documentElement.classList.toggle('crt-active', isCrtActive)
  }, [isCrtActive])

  return null
}
