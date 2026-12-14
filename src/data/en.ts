import awards from '@content/awards.json'
import exp from '@content/experience.json'
import logos from '@content/logos.json'
import news from '@content/news.json'
import res from '@content/research.json'
import site from '@content/site.json'
import talks from '@content/talks.json'
import teach from '@content/teaching.json'

import { assemble } from './assemble'

export const bundle = assemble({
  files: {
    about: import.meta.glob('@content/about.mdx', { eager: true }),
    articles: import.meta.glob('@content/articles/*.mdx', { eager: true }),
    projects: import.meta.glob('@content/projects/*.mdx', { eager: true }),
    publications: import.meta.glob('@content/publications/*.mdx', { eager: true }),
  },
  json: {
    awards,
    exp,
    logos,
    news,
    res,
    site,
    talks,
    teach,
  },
  label: 'EN',
})
