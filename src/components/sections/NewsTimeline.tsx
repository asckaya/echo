import { ArrowUpRight } from 'lucide-react'

import type { NewsDisplaySlotProps } from '@/templates/slots'

import { TerminalShell } from '@/components/ui/TerminalShell'
import {
  CommandPrompt,
  StatusGroup,
  StatusSegment,
  SyntaxText,
} from '@/components/ui/TerminalSyntax'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import { useT } from '@/hooks/useT'

const NewsTimeline = ({ news }: NewsDisplaySlotProps) => {
  const { siteOwner } = useLocalizedData()
  const { t } = useT()

  return (
    <section aria-labelledby="recent-updates">
      <TerminalShell
        bodyClassName="p-0"
        rainbowOpacity={0.64}
        statusBar={
          <StatusGroup>
            <StatusSegment value="~/news.log" />
          </StatusGroup>
        }
        title={`${siteOwner.terminalUsername}@${siteOwner.terminalHostname} — zsh — ~/news.log`}
      >
        <h2
          className="flex items-baseline border-b border-border px-4 py-4 text-base font-bold sm:px-6 sm:text-lg"
          id="recent-updates"
        >
          <span aria-hidden="true">
            <CommandPrompt type="hash" />
          </span>
          {t('home.recentUpdates')}
        </h2>
        <ul className="divide-y divide-border/65">
          {news.map((item, index) => (
            <li
              className="grid gap-x-4 gap-y-1 px-4 py-3.5 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:px-6"
              key={`${item.title}-${index.toString()}`}
            >
              <div className="pt-0.5 text-xs">
                {item.date && (
                  <time dateTime={item.sortDate}>
                    <SyntaxText type="comment">{item.date}</SyntaxText>
                  </time>
                )}
              </div>
              <div>
                <p className="text-sm font-semibold">{item.title}</p>
                {item.description && (
                  <p className="mt-1 max-w-[75ch] text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.description}
                  </p>
                )}
                {item.links
                  .filter(({ url }) => url && url !== '#')
                  .map(({ text, url }) => (
                    <a
                      className="mt-1.5 mr-3 inline-flex items-center gap-1 text-xs text-primary underline-offset-4 hover:underline"
                      href={url}
                      key={url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {text}
                      <ArrowUpRight aria-hidden="true" className="size-3" />
                    </a>
                  ))}
              </div>
            </li>
          ))}
        </ul>
      </TerminalShell>
    </section>
  )
}

export default NewsTimeline
