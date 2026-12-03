import { Link } from '@tanstack/react-router'
import { ArrowUpRight, FileText, Scan } from 'lucide-react'
import { Fragment } from 'react'

import type { Publication } from '@/types'

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { TerminalShell } from '@/components/ui/TerminalShell'
import { CommandPrompt, StatusGroup, StatusSegment } from '@/components/ui/TerminalSyntax'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import { useT } from '@/hooks/useT'
import { withBase } from '@/utils/asset'
import { formatPublicationVenue } from '@/utils/publication'

const publicationLinks = [
  ['paper', 'about.paper'],
  ['arxiv', 'about.arXiv'],
  ['projectPage', 'about.project'],
  ['code', 'about.code'],
  ['demo', 'about.demo'],
  ['dataset', 'about.dataset'],
] as const

const PublicationRow = ({ names, pub }: { names: string[]; pub: Publication }) => {
  const { t } = useT()
  const image = withBase(pub.featuredImage)
  const venue =
    pub.status === 'under-review' ? t('publications.underReview') : formatPublicationVenue(pub)

  return (
    <article className="grid gap-x-5 gap-y-3 px-4 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:px-6 md:grid-cols-[12rem_minmax(0,1fr)] lg:grid-cols-[15rem_minmax(0,1fr)]">
      {image ? (
        <Dialog>
          <DialogTrigger asChild>
            <button
              aria-label={`${t('home.expandFigure')} · ${pub.title}`}
              className="group relative h-fit w-full max-w-80 cursor-zoom-in overflow-hidden rounded-md border border-border bg-white"
              type="button"
            >
              <img
                alt=""
                className="aspect-[16/10] w-full object-contain p-1.5"
                loading="lazy"
                src={image}
              />
              <Scan
                aria-hidden="true"
                className="absolute right-1.5 bottom-1.5 size-5 rounded bg-white/95 p-0.5 text-slate-700 opacity-0 group-focus-visible:opacity-100 group-hover:opacity-100"
              />
            </button>
          </DialogTrigger>
          <DialogContent
            aria-describedby={undefined}
            className="z-[1100] w-[calc(100%-2rem)] max-w-5xl rounded-xl bg-card p-4"
          >
            <DialogTitle className="pr-5 text-base">{pub.title}</DialogTitle>
            <img
              alt={pub.title}
              className="max-h-[75vh] w-full rounded-md bg-white object-contain"
              src={image}
            />
          </DialogContent>
        </Dialog>
      ) : (
        <div
          aria-hidden="true"
          className="hidden aspect-[16/10] place-items-center rounded-md border border-dashed border-border bg-background/45 sm:grid"
        >
          <FileText className="size-7 text-primary/70" />
        </div>
      )}
      <div className="min-w-0">
        <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
          {venue && <span className="font-semibold text-primary">{venue}</span>}
          {pub.specialBadges?.map((badge) => (
            <span className="text-muted-foreground" key={badge}>
              {badge}
            </span>
          ))}
        </div>
        <h3 className="text-base font-semibold leading-snug sm:text-lg">{pub.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {pub.authors.map((author, index) => (
            <Fragment key={author}>
              {index > 0 && ', '}
              <span
                className={names.includes(author) ? 'font-semibold text-foreground' : undefined}
              >
                {author}
                {pub.isCoFirst && pub.coFirstAuthors?.includes(author) && (
                  <sup className="text-primary">*</sup>
                )}
              </span>
            </Fragment>
          ))}
          {pub.isCoFirst && (
            <span className="ml-2 text-xs italic">{t('about.equalContribution')}</span>
          )}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm">
          {publicationLinks.map(([key, label]) => {
            const href = pub.links[key]
            return (
              href && (
                <a
                  className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                  href={href}
                  key={key}
                  rel="noreferrer"
                  target="_blank"
                >
                  {t(label)}
                  <ArrowUpRight aria-hidden="true" className="size-3" />
                </a>
              )
            )
          })}
        </div>
        {pub.abstract && (
          <details className="mt-2 text-sm">
            <summary className="w-fit cursor-pointer text-muted-foreground hover:text-primary">
              {t('about.abstract')}
            </summary>
            <p className="mt-2 leading-relaxed text-muted-foreground">{pub.abstract}</p>
          </details>
        )}
      </div>
    </article>
  )
}

const SelectedPublicationsSection = () => {
  const { t } = useT()
  const { publications, siteConfig, siteOwner } = useLocalizedData()
  const names = [siteOwner.name.full, ...(siteOwner.name.authorVariants ?? [])]
  const selected = (siteConfig.selectedPublicationIds ?? []).flatMap((id) =>
    publications.filter((pub) => pub.id === id),
  )

  if (selected.length === 0) return null

  return (
    <section aria-labelledby="selected-publications">
      <TerminalShell
        bodyClassName="p-0"
        rainbowOpacity={0.64}
        statusBar={
          <StatusGroup>
            <StatusSegment value={`~/publications`} />
          </StatusGroup>
        }
        title={`${siteOwner.terminalUsername}@${siteOwner.terminalHostname} — zsh — ~/publications`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2 border-b border-border px-4 py-4 sm:px-6">
          <h2
            className="flex items-baseline text-base font-bold sm:text-lg"
            id="selected-publications"
          >
            <span aria-hidden="true">
              <CommandPrompt type="arrow" />
            </span>
            {t('about.selectedPublications')}
          </h2>
          {siteConfig.features?.publications && (
            <Link
              className="inline-flex items-center gap-1.5 text-xs text-primary underline-offset-4 hover:underline"
              to="/publications"
            >
              {t('about.viewAllPublications')}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </Link>
          )}
        </div>
        <div className="divide-y divide-border">
          {selected.map((pub) => (
            <PublicationRow key={pub.id} names={names} pub={pub} />
          ))}
        </div>
      </TerminalShell>
    </section>
  )
}

export default SelectedPublicationsSection
