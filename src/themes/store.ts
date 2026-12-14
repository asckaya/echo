import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { ThemeKey } from './registry'

import { TERMINAL_KEYS, type TerminalColors } from './engine'
import { themes } from './registry'

interface DocumentWithTransition {
  startViewTransition?: (callback: () => Promise<void> | void) => { ready: Promise<void> }
}

interface UiState {
  currentThemeKey: ThemeKey
  isCrtActive: boolean
  setTheme: (key: ThemeKey) => void
  toggleCrt: () => void
}

const applyTheme = (key: ThemeKey) => {
  const isDark = document.documentElement.classList.contains('dark')
  const root = document.documentElement
  const theme = themes[key]
  for (const [property, value] of Object.entries(theme.cssVars[isDark ? 'dark' : 'light']) as [string, string][]) {
    root.style.setProperty(property, value)
  }
  const colors = theme.terminal.colors(isDark)
  for (const name of TERMINAL_KEYS) {
    const value = colors[name]
    root.style.setProperty(`--t-${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`, value)
  }
  root.style.setProperty('--prompt-color', colors.prompt)
  root.style.setProperty('--success-color', colors.success)
}

export const applyThemeVars = (colors: TerminalColors) => {
  const { style } = document.documentElement
  for (const name of TERMINAL_KEYS) {
    style.setProperty(`--t-${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`, colors[name])
  }
  style.setProperty('--prompt-color', colors.prompt)
  style.setProperty('--success-color', colors.success)
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      currentThemeKey: 'catppuccin-mocha',
      isCrtActive: true,
      setTheme: (key) => {
        const doc = document as DocumentWithTransition
        if (!doc.startViewTransition) {
          set({ currentThemeKey: key })
          applyTheme(key)
          return
        }
        void doc.startViewTransition(async () => {
          set({ currentThemeKey: key })
          applyTheme(key)
          await Promise.resolve()
        })
      },
      toggleCrt: () => set((state) => ({ isCrtActive: !state.isCrtActive })),
    }),
    { name: 'ui-settings-store' },
  ),
)
