import { ArrowUpRight } from 'lucide-react'

import { useLocalizedData } from '@/hooks/useLocalizedData'
import { useT } from '@/hooks/useT'

const Footer = () => {
  const { t } = useT()
  const { siteOwner } = useLocalizedData()
  const { authorName, repoUrl, siteName } = siteOwner.branding

  return (
    <footer className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-t border-border pt-5 font-mono text-xs text-muted-foreground">
      <p>
        © {new Date().getFullYear()} {siteOwner.name.display}
      </p>
      <p className="flex flex-wrap items-center gap-x-1.5">
        {t('footer.poweredBy')}
        <a
          className="inline-flex items-center gap-1 text-primary hover:underline"
          href={repoUrl}
          rel="noreferrer"
          target="_blank"
        >
          {siteName}
          <ArrowUpRight aria-hidden="true" className="size-3" />
        </a>
        {t('footer.by', 'by')} {authorName}
      </p>
    </footer>
  )
}

export default Footer
