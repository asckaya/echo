import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { createElement } from 'react'

import { TerminalShell } from '@/components/ui/TerminalShell'
import { StatusGroup, StatusSegment, SyntaxText } from '@/components/ui/TerminalSyntax'
import { useThemeConfig } from '@/config/theme'
import { useColorMode } from '@/hooks/useColorMode'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import { useT } from '@/hooks/useT'
import { cn } from '@/lib/utils'

const SelectedProjectsSection = () => {
  const { projects, siteConfig, siteOwner } = useLocalizedData()
  const { t } = useT()
  const { colorMode } = useColorMode()
  const { buildCategoryThemes } = useThemeConfig()
  const themes = buildCategoryThemes(colorMode === 'dark')
  const selected = (siteConfig.selectedProjectSlugs ?? []).flatMap((slug) =>
    projects.filter((project) => project.slug === slug),
  )

  if (selected.length === 0) return null

  return (
    <section aria-labelledby="featured-projects">
      <TerminalShell
        bodyClassName="p-0"
        rainbowOpacity={0.72}
        statusBar={
          <StatusGroup>
            <StatusSegment value={`${selected.length.toString()} ${t('projects.projects')}`} />
          </StatusGroup>
        }
        title={`${siteOwner.terminalUsername}@${siteOwner.terminalHostname} — zsh — ~/projects`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2 border-b border-border px-4 py-4 sm:px-6">
          <h2 className="flex items-baseline text-base font-bold sm:text-lg" id="featured-projects">
            <span aria-hidden="true" className="mr-2 select-none">
              <SyntaxText type="function">◎</SyntaxText>
            </span>
            {t('home.selectedProjects')}
          </h2>
          {siteConfig.features?.projects && (
            <Link
              className="inline-flex items-center gap-1.5 text-xs text-primary underline-offset-4 hover:underline"
              to="/projects"
            >
              {t('home.allProjects')}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </Link>
          )}
        </div>
        <ul className="grid sm:grid-cols-2">
          {selected.map((project, index) => {
            const theme = themes[project.category]
            const source = project.link === '#' ? undefined : project.link
            return (
              <li
                className={cn(
                  'min-w-0 border-b border-border/65 px-4 py-4 sm:px-6',
                  selected.length % 2 === 1 && index === 0 && 'sm:col-span-2',
                )}
                key={project.slug}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="flex items-baseline gap-2 text-sm font-bold leading-snug sm:text-base">
                    {createElement(theme.icon, {
                      'aria-hidden': true,
                      className: 'size-4 shrink-0 self-center',
                      style: { color: theme.color },
                    })}
                    {source ? (
                      <a
                        className="inline-flex items-baseline gap-1.5 underline-offset-4 hover:underline"
                        href={source}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {project.title}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3 shrink-0 self-center text-primary"
                        />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <SyntaxText className="text-[11px]" type="comment">
                    {project.badge ?? theme.label}
                  </SyntaxText>
                </div>
                <p className="mt-1.5 max-w-[75ch] text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {project.summary}
                </p>
              </li>
            )
          })}
        </ul>
      </TerminalShell>
    </section>
  )
}

export default SelectedProjectsSection
