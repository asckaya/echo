import { describe, expect, it } from 'vitest'

import { buildTheme, CATEGORIES, rgba, TERMINAL_KEYS } from './engine'
import { palettes } from './palettes'

const themes = Object.entries(palettes).map(([id, spec]) => [id, buildTheme(spec)] as const)

describe('palettes', () => {
  it('has a full colour tuple per mode', () => {
    for (const [id, spec] of Object.entries(palettes)) {
      for (const mode of ['dark', 'light'] as const) {
        expect(spec[mode].colors.length, `${id}/${mode}`).toBe(TERMINAL_KEYS.length)
        for (const color of spec[mode].colors) expect(color).toMatch(/^(#[0-9a-f]{6}|rgba?\()/i)
      }
    }
  })

  it('defines both accents and rainbow stops for every theme', () => {
    for (const [id, spec] of Object.entries(palettes)) {
      for (const category of CATEGORIES) expect(spec.accents[category], `${id}/${category}`).toHaveLength(2)
      expect(spec.rainbow.length, id).toBeGreaterThan(2)
    }
  })
})

describe('buildTheme', () => {
  it.each(themes)('%s exposes the whole terminal palette', (_id, theme) => {
    for (const dark of [false, true]) {
      const colors = theme.terminal.colors(dark)
      expect(Object.keys(colors)).toEqual(TERMINAL_KEYS)
      for (const value of Object.values(colors)) expect(value).not.toBe('')
    }
  })

  it.each(themes)('%s themes every category', (_id, theme) => {
    for (const category of CATEGORIES) {
      for (const dark of [false, true]) {
        const look = theme.categoryThemes(dark)[category]
        expect(look.color).not.toBe('')
        expect(look.border).not.toBe('')
        expect(look.bg).toMatch(/^(#|rgba?\()/)
        expect(look.label).not.toBe('')
      }
      expect(theme.articleCategoryColors[category].bg(true)).toMatch(/^(#|rgba?\()/)
    }
  })

  it.each(themes)('%s colours every publication venue', (_id, theme) => {
    for (const venue of Object.values(theme.publicationVenueColors)) {
      expect(venue.bg(true)).toMatch(/^(#|rgba?\()/)
      expect(venue.label).not.toBe('')
    }
  })

  it.each(themes)('%s derives css variables from the palette', (_id, theme) => {
    for (const dark of [false, true]) {
      const vars = theme.cssVars[dark ? 'dark' : 'light']
      expect(Object.keys(vars).length).toBeGreaterThanOrEqual(8)
      expect(vars['--bg-color']).toBe(theme.terminal.colors(dark).bg)
      expect(vars['--text-color']).toBe(theme.terminal.colors(dark).text)
    }
  })
})

describe('rgba', () => {
  it('turns a hex colour into an alpha-qualified rgba', () => {
    expect(rgba('#ff8800', 0.5)).toBe('rgba(255, 136, 0, 0.5)')
    expect(rgba('#000000', 1)).toBe('rgba(0, 0, 0, 1)')
  })
})
