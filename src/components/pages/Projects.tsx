import { Icon } from '@iconify/react'
import { ChevronDown, Crown, FolderOpen, RefreshCw, Settings, User, X } from 'lucide-react'
import React, {useCallback, useDeferredValue, useMemo, useRef, useState } from 'react'

import type { ProjectItem, ProjectStatus } from '@/types'

import { MotionHover } from '@/components/animations/MotionList'
import { TerminalEntrance } from '@/components/animations/TerminalEntrance'
import { Clock } from '@/components/ui/Clock'
import { Collapsible, CollapsibleContent } from '@/components/ui/collapsible'
import { Dialog, DialogContent, DialogOverlay, DialogTitle } from '@/components/ui/dialog'
import { TerminalTitle, TouchBarSummary } from '@/components/ui/TerminalParts'
import { TerminalShell } from '@/components/ui/TerminalShell'
import { VirtualList } from '@/components/ui/VirtualList'
const PINNED_STATUSES: ProjectStatus[] = ['ongoing']
const STATUS_LABELS: Record<ProjectStatus, { en: string; zh: string }> = {
  archived: { en: 'Archived', zh: '已存档' },
  completed: { en: 'Completed', zh: '已完成' },
  ongoing: { en: 'In Progress', zh: '进行中' },
  planned: { en: 'Planned', zh: '计划中' },
}
import { useColorMode } from '@/hooks/useColorMode'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import { useT } from '@/hooks/useT'
import { cn } from '@/lib/utils'
import { getLocale } from '@/paraglide/runtime'
import { type CatTheme, type TerminalColors, useActiveTheme } from '@/themes'
import { linkIcon, withBase } from '@/utils/asset'
import { highlightData, HLC } from '@/utils/highlightData'

type CatThemeWithAnim = CatTheme & { anim: string }
type TabKey = 'all' | ProjectItem['category']
type TP = ProjectItem & { id: string }

const roleConfig: Record<string, { color: (d: boolean) => string; icon: React.ElementType; textKey: string }> = {
  independent: {
    color: (d) => (d ? '#ebcb8b' : '#c47d46'),
    icon: User,
    textKey: 'projects.independent',
  },
  lead: { color: (d) => (d ? '#d08770' : '#b35a2e'), icon: Crown, textKey: 'projects.lead' },
  maintainer: {
    color: (d) => (d ? '#a3be8c' : '#36805a'),
    icon: RefreshCw,
    textKey: 'projects.maintainer',
  },
  'tech-lead': {
    color: (d) => (d ? '#88c0d0' : '#2a769c'),
    icon: Settings,
    textKey: 'projects.techLead',
  },
}

const fmtDate = (v?: string) => {
  if (!v) return '—'
  const d = new Date(v)
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}
const getYear = (v?: string) => {
  if (!v) return 'Unknown'
  const d = new Date(v)
  return Number.isNaN(d.getTime()) ? 'Unknown' : d.getFullYear().toString()
}

const FlowNode: React.FC<{
  ct: CatTheme
  isDark: boolean
  isLast: boolean
  item: TP
  onImageClick: (src: string, alt: string) => void
  tc: TerminalColors
}> = ({ ct, isDark, item, onImageClick, tc }) => {
  const locale = getLocale()
  const { t } = useT()
  const [expanded, setExpanded] = useState(false)
  const role = roleConfig[item.role ?? 'independent']
  const hasImg = item.featuredImage !== undefined && item.featuredImage !== ''
  const res: { label: string; url: string }[] = []
  if (item.link) res.push({ label: t('projects.source'), url: item.link })
  item.extraLinks?.forEach((l) => {
    if (!res.some((r) => r.url === l.url)) res.push(l)
  })
  const hasExpandable =
    (item.highlights !== undefined && item.highlights.length > 0) ||
    item.story !== undefined ||
    item.Content !== undefined

  return (
    <div className="flex items-start gap-3 md:gap-4 relative py-3">
      <div className="flex-shrink-0 mt-[6px] z-10">
        <div
          className={cn(
            'h-3.5 w-3.5 rounded-full border-2 transition-all duration-200',
            item.featured ? 'shadow-[0_0_8px]' : '',
          )}
          style={{
            backgroundColor: item.featured ? ct.color : 'transparent',
            borderColor: item.featured ? ct.color : tc.border,
            boxShadow: item.featured ? `0 0 8px ${ct.color}80` : undefined,
          }}
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center flex-wrap gap-2 mb-1">
          <div className="h-0.5 w-4 rounded-full" style={{ backgroundColor: ct.color }} />
          <div className="flex items-center gap-1" style={{ color: ct.color }}>
            {React.createElement(ct.icon as React.ElementType, { className: 'w-2.5 h-2.5' })}
            <span className="font-mono text-[10px] font-semibold tracking-wide uppercase">{ct.label}</span>
          </div>
          <span className="text-[10px] text-t-border!">/</span>
          <div className="flex items-center gap-1" style={{ color: role.color(isDark) }}>
            {React.createElement(role.icon, { className: 'w-[9px] h-[9px]' })}
            <span className="font-mono text-[10px] font-bold">{t(role.textKey)}</span>
          </div>
          <span className="ml-auto flex-shrink-0 font-mono text-[10px] text-t-muted!">{fmtDate(item.date)}</span>
        </div>

        <h4
          className={cn(
            'text-sm md:text-base font-semibold leading-relaxed mb-1 transition-colors duration-150',
            hasExpandable ? 'cursor-pointer hover:opacity-80' : '',
          )}
          onClick={hasExpandable ? () => setExpanded((p) => !p) : undefined}
          style={{
            color: tc.text,
          }}
        >
          {item.title}
          {item.featured && (
            <span className="ml-2 text-xs" style={{ color: HLC.num }}>
              ★
            </span>
          )}
        </h4>

        {(item.status ?? item.badge) && (
          <div className="flex flex-wrap gap-1.5 mb-2">
            {item.status && (
              <span
                className="px-2 py-0.5 font-mono text-[10px] rounded-sm border"
                style={{
                  backgroundColor: `${ct.color}15`,
                  borderColor: ct.color,
                  color: ct.color,
                }}
              >
                {STATUS_LABELS[item.status][locale === 'zh' ? 'zh' : 'en']}
              </span>
            )}
            {item.badge && (
              <span
                className="px-2 py-0.5 font-mono text-[10px] rounded-sm border border-t-border! text-t-secondary!"
                style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)' }}
              >
                {item.badge}
              </span>
            )}
          </div>
        )}

        <div className={cn('flex flex-col gap-3 md:gap-4', hasImg ? 'lg:flex-row' : '')}>
          {hasImg && (
            <MotionHover>
              <div
                className="flex-shrink-0 w-full lg:w-[260px] rounded-sm overflow-hidden cursor-zoom-in group"
                onClick={() => {
                  if (item.featuredImage) onImageClick(withBase(item.featuredImage), item.title)
                }}
              >
                <img
                  alt={item.title}
                  className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                  src={withBase(item.featuredImage ?? '')}
                  style={{ backgroundColor: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.02)' }}
                />
              </div>
            </MotionHover>
          )}

          <div className="flex-1 flex flex-col gap-2.5 justify-center min-w-0">
            <p className="text-xs leading-relaxed text-t-secondary!">{highlightData(item.summary, HLC)}</p>
            <div className="h-px w-full opacity-40 bg-t-border!" />

            <div className="flex flex-wrap gap-1.5">
              {res.map((r) => (
                <MotionHover key={r.url}>
                  <a
                    className="flex items-center gap-1.5 px-2.5 py-1 font-mono text-xs rounded-sm border transition-all duration-150 no-underline"
                    href={r.url}
                    onClick={(e) => e.stopPropagation()}
                    rel="noopener noreferrer"
                    style={{
                      borderColor: tc.border,
                      color: tc.secondary,
                    }}
                    target="_blank"
                  >
                    <Icon className="w-[11px] h-[11px]" icon={linkIcon(r.url)} />
                    <span>{r.label}</span>
                  </a>
                </MotionHover>
              ))}
              {hasExpandable && (
                <MotionHover>
                  <button
                    className="flex items-center gap-1.5 px-2.5 py-1 font-mono text-xs rounded-sm border transition-all duration-150 cursor-pointer"
                    onClick={() => setExpanded((p) => !p)}
                    style={{
                      borderColor: expanded ? ct.color : tc.border,
                      color: expanded ? ct.color : tc.secondary,
                    }}
                  >
                    <ChevronDown
                      className={cn('w-2 h-2 transition-transform duration-150', expanded && 'rotate-180')}
                    />
                    <span>{expanded ? t('projects.less') : t('projects.details')}</span>
                  </button>
                </MotionHover>
              )}
            </div>

            {item.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((t) => (
                  <span
                    className="px-1.5 py-0.5 font-mono text-[10px] rounded-sm text-t-muted!"
                    key={t}
                    style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <Collapsible open={expanded}>
          <CollapsibleContent>
            <div className="flex flex-col gap-3 mt-3">
              {item.Content && (
                <div className="text-xs leading-relaxed space-y-3 project-mdx-content text-t-secondary!">
                  <item.Content />
                </div>
              )}
              {item.highlights && item.highlights.length > 0 && (
                <div>
                  {item.highlights.map((h, i) => (
                    <div className="text-xs leading-loose flex items-start" key={i}>
                      <span className="mr-1.5 flex-shrink-0" style={{ color: ct.color }}>
                        ▸
                      </span>
                      <span className="text-t-secondary!">{highlightData(h, HLC)}</span>
                    </div>
                  ))}
                </div>
              )}
              {item.story && (
                <div
                  className="p-3 rounded-md"
                  style={{
                    backgroundColor: isDark ? 'rgba(0,0,0,0.15)' : 'rgba(0,0,0,0.02)',
                  }}
                >
                  <p className="text-xs italic leading-relaxed text-t-muted!">"{highlightData(item.story, HLC)}"</p>
                </div>
              )}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  )
}

const Projects: React.FC = () => {
  const { colorMode } = useColorMode()
  const isDark = colorMode === 'dark'
  const { t } = useT()
  const { projects: projectData, siteOwner } = useLocalizedData()

  const [activeTab, setActiveTab] = useState<TabKey>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const deferredQuery = useDeferredValue(searchQuery)
  const [imgPreview, setImgPreview] = useState<null | { alt: string; src: string }>(null)
  const [isImgOpen, setImgOpen] = useState(false)
  const theme = useActiveTheme()
  const tc = theme.terminal.colors(isDark)
  const buildCategoryThemes = theme.categoryThemes

  const scrollRef = useRef<HTMLDivElement>(null)

  const themes = useMemo(() => {
    const base = buildCategoryThemes(isDark)
    const durations: Record<string, number> = {
      data: 2.4,
      healthcare: 1.6,
      nlp: 1.8,
      robotics: 2.2,
      tooling: 2.6,
      'web-app': 2.0,
    }
    const result = {} as Record<string, CatThemeWithAnim>
    for (const [k, v] of Object.entries(base)) {
      result[k] = { ...v, anim: `bob ${durations[k].toString()}s ease-in-out infinite` }
    }
    return result
  }, [isDark, buildCategoryThemes])

  const projects = useMemo<TP[]>(() => projectData.map((p, i) => ({ ...p, id: `p-${i.toString()}` })), [projectData])

  const tabs = useMemo(() => {
    const cnt: Record<string, number> = { all: projects.length }
    projects.forEach((p) => {
      cnt[p.category] = (cnt[p.category] ?? 0) + 1
    })
    const cats: ProjectItem['category'][] = ['robotics', 'nlp', 'web-app', 'data', 'tooling', 'healthcare']
    return [
      {
        color: tc.info,
        count: cnt.all,
        icon: FolderOpen,
        key: 'all' as TabKey,
        label: t('projects.all'),
      },
      ...cats
        .filter((k) => (cnt[k] ?? 0) > 0)
        .map((k) => ({
          color: themes[k].color,
          count: cnt[k],
          icon: themes[k].icon,
          key: k as TabKey,
          label: t(`category.${k}`),
        })),
    ]
  }, [projects, themes, tc.info, t])

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase()

    const isPinned = (p: TP) => {
      return p.status && (PINNED_STATUSES as string[]).includes(p.status)
    }

    return projects
      .filter((p) => {
        if (activeTab !== 'all' && p.category !== activeTab) return false
        if (!q) return true
        return [p.title, p.summary, p.tags.join(' '), p.highlights?.join(' ')]
          .filter((s): s is string => s != null && s !== '')
          .some((s) => s.toLowerCase().includes(q))
      })
      .sort((a, b) => {
        const aPinned = isPinned(a)
        const bPinned = isPinned(b)
        if (aPinned && !bPinned) return -1
        if (!aPinned && bPinned) return 1

        const da = a.date ? Date.parse(a.date) : 0
        const db = b.date ? Date.parse(b.date) : 0
        if (da !== db) return db - da

        if (a.featured && !b.featured) return -1
        if (!a.featured && b.featured) return 1

        return (a.title || '').localeCompare(b.title || '')
      })
  }, [projects, deferredQuery, activeTab])

  const yearGroups = useMemo(() => {
    const g: Record<string, TP[]> = {}
    filtered.forEach((p) => {
      const y = getYear(p.date)
      ;(g[y] ??= []).push(p)
    })
    return Object.entries(g)
      .sort(([a], [b]) => (a === 'Unknown' ? 1 : b === 'Unknown' ? -1 : Number(b) - Number(a)))
      .map(([year, items]) => ({ items, year }))
  }, [filtered])

  const virtualItems = useMemo(() => {
    const items: ({ count: number; type: 'header'; year: string } | { data: TP; type: 'project' })[] = []
    yearGroups.forEach((group) => {
      items.push({ count: group.items.length, type: 'header', year: group.year })
      group.items.forEach((item) => {
        items.push({ data: item, type: 'project' })
      })
    })
    return items
  }, [yearGroups])

  const totalIndep = useMemo(() => projects.filter((p) => !p.role || p.role === 'independent').length, [projects])
  const filteredIndep = useMemo(() => filtered.filter((p) => !p.role || p.role === 'independent').length, [filtered])

  const onImgClick = useCallback((src: string, alt: string) => {
    setImgPreview({ alt, src })
    setImgOpen(true)
  }, [])

  const promptPath = activeTab === 'all' ? '~' : `~/${activeTab}`

  return (
    <div className="py-8 w-full">
      <div className="flex flex-col gap-4 max-w-[1400px] mx-auto px-2 md:px-4 lg:px-8">
        <TerminalEntrance path="projects">
          <TerminalShell
            bodyClassName="p-0"
            headerRight={<Clock className="text-t-highlight!" />}
            title={<TerminalTitle arg="showcase" fn="Portfolio" name="projects" />}
            titleAlign="left"
            touchBar={
              <div className="flex items-center justify-between w-full">
                <TouchBarSummary username={siteOwner.terminalUsername}>
                  <span className="text-t-highlight!">{projects.length.toString()}</span>
                  <span> {t('projects.projectsAcross')} </span>
                  <span className="text-t-prompt!">
                    {totalIndep.toString()} {t('projects.independentlyBuilt')}
                  </span>
                </TouchBarSummary>
                <div className="flex-shrink-0 text-t-info!">~/projects/{activeTab === 'all' ? 'all' : activeTab}</div>
              </div>
            }
          >
            <div className="flex overflow-x-auto border-b scrollbar-none bg-t-tab-bar! border-t-border!">
              {tabs.map((tab) => {
                const active = activeTab === tab.key
                return (
                  <MotionHover key={tab.key}>
                    <button
                      className={cn(
                        'flex items-center gap-1.5 px-4 py-2 font-mono text-xs whitespace-nowrap border-b-2 transition-all duration-150 cursor-pointer',
                        active ? 'font-bold' : 'font-normal hover:bg-white/[0.03]',
                      )}
                      onClick={() => setActiveTab(tab.key)}
                      style={{
                        backgroundColor: active ? tc.bg : 'transparent',
                        borderBottomColor: active ? tab.color : 'transparent',
                        color: active ? tab.color : tc.muted,
                      }}
                    >
                      <div style={active && tab.key !== 'all' ? { animation: themes[tab.key].anim } : undefined}>
                        {React.createElement(tab.icon as React.ElementType, {
                          className: 'w-3 h-3',
                        })}
                      </div>
                      <span>{tab.label}</span>
                      <span className="opacity-70">({tab.count.toString()})</span>
                    </button>
                  </MotionHover>
                )
              })}
            </div>

            <div className="flex items-center gap-2 px-4 py-2 border-b text-xs font-mono bg-t-bg! border-t-border!">
              <span className="flex-shrink-0 text-t-prompt!">
                {siteOwner.terminalUsername}@projects:{promptPath}$
              </span>
              <input
                className="flex-1 bg-transparent border-none outline-none focus:ring-0 p-0 text-xs font-mono placeholder:opacity-50"
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="grep -i '...'"
                style={{ color: tc.text }}
                type="text"
                value={searchQuery}
              />
            </div>

            <VirtualList
              className="overflow-y-auto max-h-[75vh] scrollbar-thin scrollbar-thumb-gray-500/50 bg-t-bg! text-t-text!"
              contentClassName="px-3 md:px-4 lg:px-5 py-4"
              empty={
                filtered.length === 0 && (
                  <div className="px-4 py-8 text-center">
                    <p className="text-sm text-t-highlight!">{t('projects.noMatches')}</p>
                    <p className="text-xs mt-1 text-t-secondary!">{t('projects.tryAdjustingSearch')}</p>
                  </div>
                )
              }
              estimateSize={(index) => (virtualItems[index].type === 'header' ? 32 : 220)}
              getKey={(item) => (item.type === 'header' ? `header-${item.year}` : item.data.id)}
              items={virtualItems}
              minHeight={filtered.length > 0 ? '400px' : '0px'}
              renderRow={(item, _index, attrs) => (
                <div {...attrs}>
                  {item.type === 'header' ? (
                    <div className="relative mb-2">
                      <div className="flex items-center gap-2 pl-0.5">
                        <span className="font-mono text-[10px] font-semibold tracking-wide text-t-highlight!">
                          {item.year}
                        </span>
                        <div className="flex-1 h-px opacity-30 bg-t-border!" />
                        <span className="font-mono text-[10px] text-t-muted!">
                          {item.count.toString()} {t('projects.projects')}
                        </span>
                      </div>
                      <div className="absolute left-[7px] top-6 h-4 w-px opacity-30 z-0 bg-t-border!" />
                    </div>
                  ) : (
                    <div className="relative">
                      <div className="absolute left-[7px] top-0 bottom-0 w-px opacity-30 z-0 bg-t-border!" />
                      <FlowNode
                        ct={themes[item.data.category]}
                        isDark={isDark}
                        isLast={false} // idx === group.items.length - 1
                        item={item.data}
                        onImageClick={onImgClick}
                        tc={tc}
                      />
                    </div>
                  )}
                </div>
              )}
              scrollRef={scrollRef}
            />

            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-1.5 border-t text-[10px] font-mono bg-t-header! border-t-border! text-t-muted!">
              <div className="flex items-center gap-3">
                <span>
                  {filtered.length.toString()}/{projects.length.toString()} {t('projects.shown')}
                </span>
                <div className="flex items-center gap-1 font-bold text-t-success!">
                  <User className="w-[9px] h-[9px]" />
                  <span>
                    {filteredIndep.toString()} {t('projects.independent')}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-t-prompt!">
                  {siteOwner.terminalUsername}@projects:{promptPath}$
                </span>
                <div className="w-1.5 h-3 animate-pulse bg-t-prompt!" />
              </div>
            </div>
          </TerminalShell>
        </TerminalEntrance>
      </div>

      <Dialog onOpenChange={setImgOpen} open={isImgOpen}>
        <DialogOverlay className="bg-black/80 backdrop-blur-sm z-[100]" />
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none z-[101]">
          <DialogTitle className="sr-only">Project Preview</DialogTitle>
          <div className="relative">
            {imgPreview && (
              <img
                alt={imgPreview.alt}
                className="max-h-[85vh] w-auto mx-auto rounded-lg shadow-2xl"
                src={imgPreview.src}
              />
            )}
            <button
              className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors cursor-pointer"
              onClick={() => setImgOpen(false)}
            >
              <X />
            </button>
          </div>
        </DialogContent>
      </Dialog>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
      `,
        }}
      />
    </div>
  )
}

export default Projects
