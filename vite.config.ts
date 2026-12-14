import { paraglideVitePlugin } from '@inlang/paraglide-js'
import mdx from '@mdx-js/rollup'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-vite-plugin'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync, writeFileSync } from 'fs'
import { resolve } from 'path'
import rehypeKatex from 'rehype-katex'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

import contentImages from './plugins/vite-plugin-content-images'
import { preloadFonts } from './plugins/vite-plugin-preload-fonts'
import { rss } from './plugins/vite-plugin-rss'

let env: Record<string, string> = {}

const mdxPlugin = mdx({
  rehypePlugins: [rehypeKatex],
  remarkPlugins: [
    remarkGfm,
    remarkFrontmatter,
    // Injects plain-text body into frontmatter for card summaries
    () => (tree: unknown) => {
      interface MdxNode {
        children?: MdxNode[]
        type: string
        value?: string
      }
      const mdxTree = tree as MdxNode
      let text = ''
      const walk = (node: MdxNode) => {
        if (node.type === 'yaml' || node.type === 'toml') return
        if (node.type === 'text' && node.value) text += node.value + ' '
        if (node.children) node.children.forEach(walk)
      }
      walk(mdxTree)

      let yamlNode = mdxTree.children?.find((n) => n.type === 'yaml')
      if (!yamlNode) {
        yamlNode = { type: 'yaml', value: '' }
        if (mdxTree.children) {
          mdxTree.children.unshift(yamlNode)
        } else {
          mdxTree.children = [yamlNode]
        }
      }
      const cleanText = text.replace(/\n/g, ' ').replace(/"/g, '\\"').trim().slice(0, 1000)
      yamlNode.value = (yamlNode.value ?? '') + `\nbodyText: "${cleanText}"`
    },
    [remarkMdxFrontmatter, { name: 'frontmatter' }],
    remarkMath,
  ],
})

// https://vitejs.dev/config/
export default defineConfig({
  base: process.env.BASE_URL ?? '/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
      },
      output: {
        /**
         * Split vendor libraries into logical chunks so the browser can cache
         * them independently and visitors only download what changed.
         */
        manualChunks(id) {
          if (!id.includes('node_modules')) return

          if (id.includes('/react-dom/')) return 'react-dom'
          if (
            id.includes('/react/') ||
            id.includes('/@tanstack/react-router/') ||
            id.includes('/scheduler/')
          )
            return 'react-core'

          if (id.includes('framer-motion')) return 'motion'

          if (
            id.includes('/@mdx-js/') ||
            id.includes('/remark-') ||
            id.includes('/rehype-') ||
            id.includes('/katex/')
          )
            return 'mdx'

          return 'vendor'
        },
      },
    },
  },
  plugins: [
    tailwindcss(),
    {
      ...mdxPlugin,
      transform: {
        filter: { id: /\.(?:mdx?|markdown|mdown|mdwn|mkd|mkdn|mkdown|ron)(?:\?|$)/ },
        handler: mdxPlugin.transform,
      },
    },
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler', {}]],
      },
    }),
    paraglideVitePlugin({
      outdir: './src/paraglide',
      project: './project.inlang',
    }),
    tanstackRouter({
      generatedRouteTree: './src/routeTree.gen.ts',
      routesDirectory: './src/routes',
    }),
    contentImages(),
    preloadFonts(),
    rss(),
    VitePWA({
      manifest: {
        background_color: '#11111b',
        icons: [
          { sizes: '192x192', src: 'icon.png', type: 'image/png' },
          { sizes: '512x512', src: 'social-preview.png', type: 'image/png' },
        ],
        name: 'Echo',
        scope: '.',
        short_name: 'Echo',
        start_url: '.',
        theme_color: '#11111b',
      },
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{css,html,ico,js,png,svg,woff2,xml}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        navigateFallback: 'index.html',
      },
    }),
    {
      configResolved(config) {
        env = config.env
      },
      name: 'html-env-defaults',
      transformIndexHtml: {
        handler(html) {
          const defaults: Record<string, string> = {
            VITE_SITE_AUTHOR: 'Echo',
            VITE_SITE_DESCRIPTION: 'Terminal-style personal portfolio: publications, projects, writing.',
            VITE_SITE_TITLE: 'Echo',
            VITE_SITE_URL: 'https://asckaya.github.io/echo/',
          }
          return html.replace(/__(SITE_[A-Z]+)__/g, (_match, key: string) => env[`VITE_${key}`] ?? defaults[`VITE_${key}`])
        },
        order: 'pre',
      },
    },
    {
      closeBundle() {
        const outDir = resolve(__dirname, 'dist')
        try {
          mkdirSync(outDir, { recursive: true })
          copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
          writeFileSync(resolve(outDir, '.nojekyll'), '')
        } catch {
          // Build output not available (e.g. dev mode) — skip
        }
      },
      name: 'spa-fallback-postbuild',
    },
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@content': resolve(__dirname, 'content'),
      '@content/zh': resolve(__dirname, 'content/zh'),
    },
  },
})
