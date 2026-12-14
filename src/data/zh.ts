import awardsZh from '@content/zh/awards.json'
import expZh from '@content/zh/experience.json'
import logosZh from '@content/zh/logos.json'
import newsZh from '@content/zh/news.json'
import resZh from '@content/zh/research.json'
import siteZh from '@content/zh/site.json'
import talksZh from '@content/zh/talks.json'
import teachZh from '@content/zh/teaching.json'

import { assemble } from './assemble'

export const bundle = assemble({
  files: {
    about: import.meta.glob('@content/zh/about.mdx', { eager: true }),
    articles: import.meta.glob('@content/zh/articles/*.mdx', { eager: true }),
    projects: import.meta.glob('@content/zh/projects/*.mdx', { eager: true }),
    publications: import.meta.glob('@content/zh/publications/*.mdx', { eager: true }),
  },
  json: {
    awards: awardsZh,
    exp: expZh,
    logos: logosZh,
    news: newsZh,
    res: resZh,
    site: siteZh,
    talks: talksZh,
    teach: teachZh,
  },
  label: 'ZH',
})
