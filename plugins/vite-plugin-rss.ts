import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

import type { Plugin } from 'vite'

const ARTICLES = resolve(__dirname, '../content/articles')
const SITE_URL = 'https://asckaya.github.io/echo/'

interface Post {
  body: string
  date: string
  slug: string
  title: string
}

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const readPosts = (): Post[] =>
  readdirSync(ARTICLES)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => {
      const raw = readFileSync(resolve(ARTICLES, file), 'utf8')
      const [frontmatter = '', ...rest] = raw.split('---\n').slice(1)
      const field = (key: string) => new RegExp(`^${key}:\\s*(.+)$`, 'm').exec(frontmatter)?.[1].trim() ?? ''
      return {
        body: rest.join('---\n').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 400),
        date: new Date(field('date')).toUTCString(),
        slug: file.replace(/\.mdx$/, ''),
        title: field('title'),
      }
    })
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))

export const rss = (siteUrl = SITE_URL): Plugin => ({
  closeBundle() {
    try {
      const items = readPosts()
        .map(
          (post) => `    <item>
      <title>${escape(post.title)}</title>
      <link>${siteUrl}articles/${post.slug}</link>
      <guid>${siteUrl}articles/${post.slug}</guid>
      <pubDate>${post.date}</pubDate>
      <description>${escape(post.body)}</description>
    </item>`,
        )
        .join('\n')

      writeFileSync(
        resolve(__dirname, '../dist/rss.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Echo</title>
    <link>${siteUrl}</link>
    <description>Terminal-style personal portfolio.</description>
${items}
  </channel>
</rss>
`,
      )
    } catch {
      // Content directory missing (e.g. dev): nothing to emit.
    }
  },
  name: 'rss-feed',
})
