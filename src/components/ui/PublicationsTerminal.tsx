import {
  Atom,
  BarChart3,
  Bot,
  ChevronRight,
  CloudSun,
  FileText,
  Globe,
  Hand,
  Network,
  Star,
  Trophy,
  Video,
} from 'lucide-react'
import React, { useCallback, useDeferredValue, useMemo, useRef, useState } from 'react'

import { MotionBox, MotionHover } from '@/components/animations/MotionList'
import { TerminalEntrance } from '@/components/animations/TerminalEntrance'
import { Badge } from '@/components/ui/badge'
import { Clock } from '@/components/ui/Clock'
import { Collapsible, CollapsibleContent } from '@/components/ui/collapsible'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { FilterSelect, StatTile, TerminalTitle, TouchBarSummary } from '@/components/ui/TerminalParts'
import { TerminalShell } from '@/components/ui/TerminalShell'
import { TerminalInput } from '@/components/ui/TerminalSyntax'
import { VirtualList } from '@/components/ui/VirtualList'
import { getPublicationStats } from '@/data'
import { useColorMode } from '@/hooks/useColorMode'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import { useT } from '@/hooks/useT'
import { cn } from '@/lib/utils'
import { useActiveTheme } from '@/themes'
import { withBase } from '@/utils/asset'
import { highlightData, HLC } from '@/utils/highlightData'
import { formatPublicationVenue } from '@/utils/publication'

const emojiIconMap: Record<string, React.ElementType | undefined> = {
  '⚽': Trophy,
  '🌀': Atom,
  '🌐': Globe,
  '🌟': Star,
  '🎬': Video,
  '💭': CloudSun,
  '📝': FileText,
  '🕸️': Network,
  '🤖': Bot,
  '🦾': Hand,
}

const LINK_BADGES = [
  { className: 'bg-blue-500/20 text-blue-400', key: 'paper', label: 'PDF' },
  { className: 'bg-green-500/20 text-green-400', key: 'code', label: 'CODE' },
  { className: 'bg-purple-500/20 text-purple-400', key: 'projectPage', label: 'PROJ' },
] as const

const PublicationsTerminal: React.FC = () => {
  const { colorMode } = useColorMode()
  const isDark = colorMode === 'dark'
  const { publications, siteOwner } = useLocalizedData()
  const { t } = useT()
  const [searchQuery, setSearchQuery] = useState('')
  const deferredQuery = useDeferredValue(searchQuery)
  const [selectedYear, setSelectedYear] = useState<string>('all')
  const [selectedVenue, setSelectedVenue] = useState<string>('all')
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({})
  const [showStats, setShowStats] = useState(false)
  const [currentCommand, setCurrentCommand] = useState('')
  const [imagePreview, setImagePreview] = useState<null | { alt: string; src: string }>(null)
  const [isImageOpen, setIsImageOpen] = useState(false)

  const theme = useActiveTheme()
  const publicationVenueColors = theme.publicationVenueColors
  const tc = theme.terminal.colors(isDark)

  const parentRef = useRef<HTMLDivElement>(null)

  const venueColors = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(publicationVenueColors).map(([k, v]) => [
          k,
          { bg: v.bg(isDark), fg: v.fg(isDark), label: v.label },
        ]),
      ) as Record<string, { bg: string; fg: string; label: string }>,
    [publicationVenueColors, isDark],
  )

  const stats = useMemo(() => getPublicationStats(publications), [publications])

  const filteredPublications = useMemo(() => {
    let filtered = [...publications]
    if (deferredQuery) {
      const query = deferredQuery.toLowerCase()
      filtered = filtered.filter(
        (pub) =>
          pub.title.toLowerCase().includes(query) ||
          pub.authors.some((author) => author.toLowerCase().includes(query)) ||
          pub.venue.toLowerCase().includes(query) ||
          pub.keywords?.some((keyword) => keyword.toLowerCase().includes(query)),
      )
    }
    if (selectedYear !== 'all') {
      filtered = filtered.filter((pub) => pub.year.toString() === selectedYear)
    }
    if (selectedVenue !== 'all') {
      filtered = filtered.filter(
        (pub) => (pub.status === 'under-review' ? pub.status : pub.venueType) === selectedVenue,
      )
    }
    filtered.sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year
      return 0
    })
    return filtered
  }, [publications, deferredQuery, selectedYear, selectedVenue])

  const estimateSize = useCallback(() => 220, [])

  const availableYears = useMemo(() => {
    const years = [...new Set(publications.map((p) => p.year))].sort((a, b) => b - a)
    return years
  }, [publications])

  const toggleExpanded = (id: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  const handleCommand = (cmd: string) => {
    const parts = cmd.toLowerCase().split(' ')
    const commandName = parts[0]
    switch (commandName) {
      case 'clear':
        setSearchQuery('')
        setSelectedYear('all')
        setSelectedVenue('all')
        break
      case 'filter':
        if (parts[1] === 'year' && parts[2]) setSelectedYear(parts[2])
        else if (parts[1] === 'venue' && parts[2]) setSelectedVenue(parts[2])
        break
      case 'help':
        alert('Commands: search <query>, filter year <year>, filter venue <type>, stats, clear, help')
        break
      case 'search':
        setSearchQuery(parts.slice(1).join(' '))
        break
      case 'stats':
        setShowStats(!showStats)
        break
    }
    setCurrentCommand('')
  }

  const showImagePreview = useCallback((src?: string, alt?: string) => {
    if (!src) return
    setImagePreview({ alt: alt ?? 'publication preview', src })
    setIsImageOpen(true)
  }, [])

  return (
    <div className="py-8 w-full">
      <div className="flex flex-col gap-6 max-w-[1400px] mx-auto px-2 md:px-4 lg:px-6">
        <TerminalEntrance path="publications">
          <TerminalShell
            bodyClassName="p-0"
            headerRight={<Clock />}
            rainbowHeight="3px"
            rainbowOpacity={0.6}
            title={<TerminalTitle arg="publications" fn="Explorer" name="papers" />}
            titleAlign="left"
            touchBar={
              <>
                <TouchBarSummary className="text-t-secondary!" username={siteOwner.terminalUsername}>
                  <span className="text-t-highlight!">{stats.total.toString()}</span>
                  <span> papers, </span>
                  <span className="text-t-success!">{stats.firstAuthor.toString()} first-authored</span>
                  <span> across </span>
                  <span className="text-t-command!">{Object.keys(stats.byVenue).length.toString()} venue types</span>
                  <span className="mx-1 text-t-border!">·</span>
                  <span className="text-t-param!">{stats.withCode.toString()} open-source</span>
                </TouchBarSummary>
                <div className="flex-shrink-0 text-t-command!">~/publications</div>
              </>
            }
          >
            <div className="px-4 py-3 border-b bg-t-bg! border-t-border!">
              <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
                <div
                  className={cn(
                    'flex items-center flex-1 px-3 py-1.5 rounded-md border transition-all duration-200 focus-within:ring-1',
                    isDark ? 'bg-black/20' : 'bg-black/5',
                    'border-border',
                  )}
                >
                  <ChevronRight className="text-[10px] mr-2 text-t-prompt!" />
                  <span className="text-xs font-bold mr-2 text-t-command!">grep</span>
                  <span className="hidden sm:inline text-xs mr-2 text-t-secondary!">-i</span>
                  <input
                    className="flex-1 bg-transparent border-none outline-none focus:ring-0 p-0 text-xs font-mono placeholder:opacity-50"
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="'robotics' papers/*"
                    style={{ color: tc.text }}
                    type="text"
                    value={searchQuery}
                  />
                </div>

                <div className="flex flex-wrap gap-2 justify-between md:justify-end">
                  <FilterSelect
                    backgroundColor={isDark ? 'rgba(0,0,0,0.2)' : 'white'}
                    borderColor={tc.border}
                    onValueChange={setSelectedYear}
                    options={[
                      { label: '--year=ALL', value: 'all' },
                      ...availableYears.map((year) => ({ label: `--year=${year.toString()}`, value: year.toString() })),
                    ]}
                    paramColor={tc.param}
                    value={selectedYear}
                    wrapperClassName="flex-1 md:flex-initial min-w-[100px] relative"
                  />

                  <FilterSelect
                    backgroundColor={isDark ? 'rgba(0,0,0,0.2)' : 'white'}
                    borderColor={tc.border}
                    onValueChange={setSelectedVenue}
                    options={[
                      { label: '--type=ALL', value: 'all' },
                      { label: '--type=CONF', value: 'conference' },
                      { label: '--type=WORKSHOP', value: 'workshop' },
                      { label: '--type=DEMO', value: 'demo' },
                      { label: '--type=JOURNAL', value: 'journal' },
                      { label: '--type=PREPRINT', value: 'preprint' },
                      { label: t('publications.underReview'), value: 'under-review' },
                    ]}
                    paramColor={tc.param}
                    value={selectedVenue}
                    wrapperClassName="flex-[1.2] md:flex-initial min-w-[110px] relative"
                  />

                  <button
                    className={cn(
                      'flex items-center justify-center flex-1 md:flex-initial h-[34px] px-3 rounded-md border text-xs font-bold font-mono transition-all duration-200 cursor-pointer',
                      showStats ? 'shadow-inner' : 'hover:opacity-80',
                    )}
                    onClick={() => setShowStats(!showStats)}
                    style={{
                      backgroundColor: showStats ? tc.highlight : 'transparent',
                      borderColor: showStats ? tc.highlight : tc.border,
                      color: showStats ? tc.bg : tc.info,
                    }}
                  >
                    <BarChart3 className="mr-2" />
                    <span>--stats</span>
                    {showStats && <span className="ml-1">:ON</span>}
                  </button>
                </div>
              </div>
            </div>

            <Collapsible open={showStats}>
              <CollapsibleContent>
                <MotionBox delay={0.1}>
                  <div
                    className="px-4 py-3 border-b flex flex-wrap gap-6 border-t-border!"
                    style={{ backgroundColor: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.03)' }}
                  >
                    <StatTile className="text-t-highlight!" label="Total" value={stats.total} />
                    <StatTile className="text-t-success!" label="First Author" value={stats.firstAuthor} />
                    <StatTile className="text-t-command!" label="With Code" value={stats.withCode} />
                    <StatTile className="text-t-param!" label="Conferences" value={stats.byVenue.conference ?? 0} />
                    <StatTile className="text-t-warning!" label="Workshops" value={stats.byVenue.workshop ?? 0} />
                  </div>
                </MotionBox>
              </CollapsibleContent>
            </Collapsible>

            <VirtualList
              className="overflow-y-auto max-h-[70vh] scrollbar-thin scrollbar-thumb-gray-500/50 bg-t-bg! text-t-text!"
              estimateSize={estimateSize}
              getKey={(pub) => pub.id}
              header={
                <div className="flex px-4 py-2 text-[10px] font-bold border-b sticky top-0 z-20 bg-t-bg! border-t-border! text-t-info!">
                  <div className="hidden md:block w-[320px] mr-6">PREVIEW</div>
                  <div className="flex-1">PUBLICATION</div>
                  <div className="hidden md:block w-[150px]">RESOURCES</div>
                  <div className="w-[50px] text-center">MORE</div>
                </div>
              }
              items={filteredPublications}
              renderRow={(pub, _index, attrs) => {
                const vc = venueColors[pub.venueType]
                return (
                  <div {...attrs}>
                    <MotionBox>
                      <div className="border-b border-dotted transition-colors duration-150 hover:bg-white/[0.03] dark:hover:bg-white/[0.02] border-t-border!">
                        <div
                          className="flex flex-wrap items-center gap-3 px-4 py-4 cursor-pointer md:min-h-[200px] md:flex-nowrap md:gap-4 md:py-6"
                          onClick={() => toggleExpanded(pub.id)}
                        >
                          <div className="flex-1 min-w-0 pr-2">
                            <div className="flex items-start gap-1 mb-1.5">
                              {(() => {
                                const Icon = pub.emoji ? emojiIconMap[pub.emoji] : null
                                if (!Icon) return null
                                return <Icon className="flex-shrink-0 mt-1 mr-1" style={{ color: vc.fg }} />
                              })()}
                              <h3 className="text-sm md:text-base font-semibold leading-relaxed text-t-text!">
                                {highlightData(pub.title, HLC)}
                              </h3>
                            </div>
                            <div className="flex items-center flex-wrap gap-2 mb-2">
                              <span
                                className="px-1.5 py-0 text-[10px] font-mono border rounded-sm whitespace-normal text-left"
                                style={{
                                  backgroundColor: `${vc.bg}20`,
                                  borderColor: vc.fg,
                                  color: vc.fg,
                                }}
                              >
                                {pub.status === 'under-review'
                                  ? t('publications.underReview')
                                  : formatPublicationVenue(pub)}
                              </span>
                              {pub.status !== 'under-review' && (
                                <Badge
                                  className="text-[10px] border-none"
                                  style={{
                                    backgroundColor: `${vc.fg}20`,
                                    color: vc.fg,
                                  }}
                                >
                                  {vc.label}
                                </Badge>
                              )}
                              {pub.specialBadges?.map((badge) => (
                                <Badge
                                  className="text-[10px] border-none"
                                  key={badge}
                                  style={{
                                    backgroundColor:
                                      badge === 'Best Paper' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(107, 114, 128, 0.2)',
                                    color: badge === 'Best Paper' ? '#ef4444' : tc.secondary,
                                  }}
                                >
                                  {badge}
                                </Badge>
                              ))}
                            </div>
                            <div className="text-xs leading-relaxed text-t-secondary!">
                              {pub.authors.map((author, i) => {
                                const cleanAuthor = author.replace('*', '')
                                const hasAsterisk = author.includes('*')
                                const isOwner = (siteOwner.name.authorVariants as readonly string[]).includes(
                                  cleanAuthor,
                                )
                                return (
                                  <span key={i}>
                                    {isOwner ? (
                                      <span className="font-bold text-t-success!">
                                        {cleanAuthor}
                                        {hasAsterisk && <span className="relative -top-0.5 text-t-warning!">*</span>}
                                        {pub.isFirstAuthor && i === 0 && !hasAsterisk && ' (1st)'}
                                        {pub.isCorrespondingAuthor && ' (†)'}
                                      </span>
                                    ) : (
                                      <span>
                                        {cleanAuthor}
                                        {hasAsterisk && <span className="relative -top-0.5 text-t-warning!">*</span>}
                                      </span>
                                    )}
                                    {i < pub.authors.length - 1 ? ', ' : ''}
                                  </span>
                                )
                              })}
                              {pub.coFirstAuthors && pub.coFirstAuthors.length > 0 && (
                                <span className="ml-2 text-[10px] text-t-info!">(* co-first)</span>
                              )}
                            </div>
                            {pub.links.arxiv && (
                              <a
                                className="mt-2 inline-flex text-xs font-semibold underline-offset-4 hover:underline"
                                href={pub.links.arxiv}
                                onClick={(e) => e.stopPropagation()}
                                rel="noreferrer"
                                style={{ color: tc.command }}
                                target="_blank"
                              >
                                {t('about.arXiv')} ↗
                              </a>
                            )}
                          </div>

                          <div className="hidden md:block w-[150px]">
                            <div className="flex flex-wrap gap-1">
                              {LINK_BADGES.map(({ className, key, label }) => {
                                const href = pub.links[key]
                                if (!href) return null
                                return (
                                  <MotionHover key={key}>
                                    <a
                                      className="no-underline"
                                      href={href}
                                      onClick={(e) => e.stopPropagation()}
                                      target="_blank"
                                    >
                                      <Badge className={`${className} border-none text-[10px]`}>{label}</Badge>
                                    </a>
                                  </MotionHover>
                                )
                              })}
                            </div>
                          </div>
                          <div
                            className="w-[50px] text-center font-bold"
                            style={{ color: expandedItems[pub.id] ? tc.info : tc.command }}
                          >
                            {expandedItems[pub.id] ? '-' : '+'}
                          </div>
                          {pub.featuredImage && (
                            <button
                              aria-label={`${t('home.expandFigure')} · ${pub.title}`}
                              className="group flex w-full shrink-0 cursor-zoom-in items-center justify-center overflow-hidden rounded-md border md:order-first md:mr-4 md:w-[180px] lg:w-[320px]"
                              onClick={(e) => {
                                e.stopPropagation()
                                showImagePreview(pub.featuredImage, pub.title)
                              }}
                              style={{ backgroundColor: tc.bg, borderColor: tc.border }}
                              type="button"
                            >
                              <img
                                alt=""
                                className="aspect-video max-h-32 w-full object-contain p-1 motion-safe:transition-transform motion-safe:group-hover:scale-[1.02] md:max-h-[180px]"
                                loading="lazy"
                                src={withBase(pub.featuredImage)}
                              />
                            </button>
                          )}
                        </div>

                        <Collapsible open={expandedItems[pub.id]}>
                          <CollapsibleContent>
                            <div
                              className={cn(
                                'mx-4 mb-4 px-4 py-4 md:px-6',
                                pub.featuredImage && 'md:ml-[calc(180px+3rem)] lg:ml-[calc(320px+3rem)]',
                              )}
                            >
                              {pub.abstract && (!pub.Content || pub.abstract !== pub.bodyText) && (
                                <div className="mb-4">
                                  <div className="text-[10px] font-bold uppercase tracking-widest mb-1 text-t-info!"></div>
                                  <p className="text-xs leading-relaxed italic text-t-secondary!">{pub.abstract}</p>
                                </div>
                              )}
                              {pub.keywords && (
                                <div className="flex flex-wrap gap-2">
                                  {pub.keywords.map((kw) => (
                                    <span className="text-[10px] font-mono text-t-highlight!" key={kw}>
                                      #{kw}
                                    </span>
                                  ))}
                                </div>
                              )}
                              {pub.Content && (
                                <div className="mt-4">
                                  <pub.Content />
                                </div>
                              )}
                            </div>
                          </CollapsibleContent>
                        </Collapsible>
                      </div>
                    </MotionBox>
                  </div>
                )
              }}
              scrollRef={parentRef}
            />

            <div className="px-4 py-2 border-t bg-t-header! border-t-border!">
              <TerminalInput
                onChange={(e) => setCurrentCommand(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCommand(currentCommand)
                }}
                placeholder="type 'help' for commands..."
                promptClassName="text-[var(--prompt-color)]"
                style={{ color: tc.text }}
                value={currentCommand}
              />
            </div>
          </TerminalShell>
        </TerminalEntrance>
      </div>

      <Dialog onOpenChange={setIsImageOpen} open={isImageOpen}>
        <DialogContent
          aria-describedby={undefined}
          className="z-[1100] w-[calc(100%-2rem)] max-w-5xl overflow-hidden rounded-lg bg-card p-3"
        >
          <DialogTitle className="pr-8 text-sm">{imagePreview?.alt}</DialogTitle>
          <div>
            {imagePreview && (
              <img
                alt={imagePreview.alt}
                className="mx-auto max-h-[75vh] w-full object-contain"
                src={withBase(imagePreview.src)}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default PublicationsTerminal
