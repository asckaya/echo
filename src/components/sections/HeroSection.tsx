import { useQuery } from '@tanstack/react-query'
import { m, useReducedMotion } from 'motion/react'
import { memo, useEffect, useState } from 'react'

import type { Research } from '@/types'

import { HeroAffiliations } from '@/components/sections/HeroAffiliations'
import DynamicIcon from '@/components/ui/DynamicIcon'
import { TerminalShell } from '@/components/ui/TerminalShell'
import {
  CommandPrompt,
  StatusGroup,
  StatusSegment,
  StatusSeparator,
  TerminalDivider,
} from '@/components/ui/TerminalSyntax'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import { useT } from '@/hooks/useT'
import { cn } from '@/lib/utils'
import * as messages from '@/paraglide/messages'
import { withBase } from '@/utils/asset'

const MotionBox = m.div
const MotionHeading = m.h1
const MotionSpan = m.span

export interface HeroSectionProps {
  avatar: string
  education?: { course: string; detail?: string; institution: string; year: string }[]
  educationLogos?: Record<string, string>
  research?: Research['currentResearch']
  researchLogos?: Record<string, string>
}

interface GitHubUser {
  followers: number
  public_repos: number
}

function HeroSubtitle({ subtitles }: { subtitles: string[] }) {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const rotate = !reduceMotion && subtitles.length > 1
  const activeIndex = rotate ? index % subtitles.length : 0

  useEffect(() => {
    if (!rotate) return

    const timer = window.setInterval(() => {
      setIndex((previous) => (previous + 1) % subtitles.length)
    }, 2000)

    return () => window.clearInterval(timer)
  }, [rotate, subtitles.length])

  if (subtitles.length === 0) return null

  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] text-sm leading-6 md:text-base" id="profile-subtitle">
      {(rotate ? subtitles : subtitles.slice(0, 1)).map((subtitle, position) => {
        const active = position === activeIndex

        return (
          <div
            aria-hidden={!active}
            className={cn(
              'col-start-1 row-start-1 flex flex-wrap content-center items-center justify-center gap-x-2 gap-y-0.5 lg:justify-start',
              !active && 'invisible',
            )}
            key={position}
          >
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <span aria-hidden="true">
                <CommandPrompt className="mr-0" />
              </span>
              {messages.hero_sometimesI()}
            </span>
            <span className="inline-flex max-w-full items-center gap-1.5">
              <MotionSpan
                animate={{ opacity: 1, transform: 'translateY(0)' }}
                className="min-w-0 text-center font-bold text-cyan-400 lg:text-left"
                initial={rotate && active ? { opacity: 0, transform: 'translateY(0.35em)' } : false}
                key={active ? 'visible' : 'hidden'}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              >
                {subtitle}
              </MotionSpan>
              <span
                aria-hidden="true"
                className={cn('h-4 w-1.5 shrink-0 bg-cyan-400', active && 'motion-safe:animate-blink')}
              />
            </span>
          </div>
        )
      })}
    </div>
  )
}

const HeroSection = memo(
  ({ avatar, education = [], educationLogos = {}, research = [], researchLogos = {} }: HeroSectionProps) => {
    const { about, heroSocialIcons, siteConfig, siteOwner } = useLocalizedData()
    const { t } = useT()
    const reduceMotion = useReducedMotion()
    const email = siteOwner.contact.academicEmail ?? siteOwner.contact.email

    const { data: githubData, isError } = useQuery<GitHubUser | null>({
      queryFn: async () => {
        const username = siteOwner.social.github.split('/').pop()
        if (!username) return null
        const res = await fetch(`https://api.github.com/users/${username}`)
        if (!res.ok) throw new Error('GitHub fetch failed')
        return res.json() as Promise<GitHubUser>
      },
      queryKey: ['github-profile', siteOwner.social.github],
      staleTime: 1000 * 60 * 5,
    })

    return (
      <section aria-labelledby="profile-name" className="w-full">
        <TerminalShell
          bodyClassName="p-4 md:p-6 lg:p-8"
          rainbowHeight="4px"
          rainbowOpacity={0.8}
          showRainbow
          statusBar={
            <>
              <StatusGroup>
                <StatusSegment dotColor="text-green-400" value="System Online" />
                <StatusSeparator />
                <StatusSegment
                  label="Github:"
                  value={
                    githubData
                      ? `${githubData.public_repos.toString()} repos · ${githubData.followers.toString()} followers`
                      : isError
                        ? '—'
                        : 'loading…'
                  }
                />
              </StatusGroup>
              <StatusGroup>
                <StatusSegment value="UTF-8" />
                <StatusSeparator />
                <StatusSegment value="main*" valueClassName="text-cyan-400" />
              </StatusGroup>
            </>
          }
          title={`${siteOwner.terminalUsername}@${siteOwner.terminalHostname} — zsh — 80x24`}
        >
          <div className="flex flex-col items-center justify-between gap-4 lg:flex-row lg:gap-12">
            <div className="order-2 flex w-full min-w-0 flex-1 flex-col items-center gap-3 lg:order-none lg:items-start">
              <MotionHeading
                animate={{ opacity: 1 }}
                className={cn(
                  'flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-start',
                  'text-xl md:text-2xl lg:text-4xl font-bold leading-tight mb-2 text-foreground w-full',
                  'text-center lg:text-left',
                )}
                id="profile-name"
                initial={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span aria-hidden="true">
                  <CommandPrompt className="md:text-2xl lg:text-4xl" />
                </span>
                <MotionSpan
                  animate={{ width: 'auto' }}
                  className="inline-block overflow-hidden whitespace-nowrap mr-2"
                  initial={{ width: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                >
                  {messages.hero_greeting()}
                </MotionSpan>
                <MotionSpan
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-1 font-mono text-cyan-400"
                  initial={{ opacity: 0 }}
                  transition={{ delay: 0.6, duration: 0.2 }}
                >
                  <MotionSpan
                    animate={{ width: 'auto' }}
                    className="inline-block overflow-hidden whitespace-nowrap"
                    initial={{ width: 0 }}
                    transition={{ delay: 0.7, duration: 0.3 }}
                  >
                    {siteOwner.name.display}
                  </MotionSpan>
                </MotionSpan>
              </MotionHeading>

              <HeroSubtitle subtitles={siteOwner.rotatingSubtitles} />

              <TerminalDivider className="my-2" />

              <HeroAffiliations
                education={education}
                educationLogos={educationLogos}
                research={research}
                researchLogos={researchLogos}
              />

              <TerminalDivider className="my-2" />

              <div className="flex flex-col lg:flex-row items-center gap-4 w-full">
                <div className="flex items-start gap-2 flex-1">
                  <span className="text-cyan-400 font-bold text-xs mt-0.5">{'>'}</span>
                  <p className="text-muted-foreground text-[11px] md:text-xs italic leading-relaxed text-center lg:text-left opacity-80">
                    {about.researchTitle ?? siteConfig.tagline}
                  </p>
                </div>
                <div className="flex flex-row flex-shrink-0 gap-4 items-center">
                  {email && (
                    <a
                      className="no-underline hover:no-underline group"
                      href={`mailto:${email}`}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <div className="flex flex-row items-center group-hover:text-cyan-400 text-muted-foreground gap-2 transition-all duration-150">
                        <DynamicIcon className="h-4 w-4" name="FaEnvelope" />
                        <span className="font-mono text-xs font-bold">{t('home.email')}</span>
                      </div>
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="contents lg:flex lg:flex-col lg:items-center lg:gap-5">
              <MotionBox
                animate={{ opacity: 1, scale: 1 }}
                className="order-1 lg:order-none"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
              >
                <div className="relative group">
                  <div
                    className="absolute -inset-1 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200 motion-safe:animate-pulse"
                    style={{ backgroundColor: 'var(--accent-color)' }}
                  />
                  <img
                    alt={siteOwner.name.display}
                    className="relative size-28 rounded-2xl border-2 border-border object-cover shadow-inner sm:size-36 lg:size-[260px]"
                    decoding="async"
                    fetchPriority="high"
                    height={260}
                    src={withBase(`images/${avatar}`)}
                    width={260}
                  />
                </div>
              </MotionBox>

              <div className="order-3 flex items-center justify-center gap-2 lg:order-none">
                {heroSocialIcons
                  .filter((item) => item.href)
                  .map((item) => (
                    <a
                      className="no-underline hover:no-underline"
                      href={item.href}
                      key={item.label}
                      rel="noopener noreferrer"
                      target="_blank"
                      title={item.label}
                    >
                      <div className="text-muted-foreground hover:text-cyan-400 hover:scale-110 cursor-pointer p-2 rounded-full hover:bg-secondary/20 transition-all duration-200">
                        <DynamicIcon className="h-4 w-4 md:h-5 md:w-5" name={item.icon} />
                      </div>
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </TerminalShell>
      </section>
    )
  },
)

HeroSection.displayName = 'HeroSection'

export default HeroSection
