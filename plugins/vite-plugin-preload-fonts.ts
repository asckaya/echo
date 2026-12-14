import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

import type { Plugin } from 'vite'

// The hero text is the LCP element; the browser discovers the webfont only after
// the CSS parse, so preload the two Latin weights the shell renders in.
const PRELOAD = [/maple-mono-cn-Regular-latin-.*\.woff2$/, /maple-mono-cn-Bold-latin-.*\.woff2$/]

export const preloadFonts = (): Plugin => {
  let base = '/'

  return {
    configResolved(config) {
      base = config.base
    },
    closeBundle() {
      const dir = resolve(process.cwd(), 'dist/assets')
      const links = readdirSync(dir)
        .filter((file) => PRELOAD.some((pattern) => pattern.test(file)))
        .sort()
        .map((file) => `    <link crossorigin href="${base}assets/${file}" rel="preload" as="font" type="font/woff2" />`)
        .join('\n')
      if (!links) return
      const page = resolve(process.cwd(), 'dist/index.html')
      const html = readFileSync(page, 'utf8')
      if (html.includes('as="font"')) return
      writeFileSync(page, html.replace('</head>', `${links}\n  </head>`))
    },
    name: 'preload-fonts',
  }
}
