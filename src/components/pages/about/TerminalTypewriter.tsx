import React, { useEffect, useMemo, useState } from 'react'

import { TerminalShell } from '@/components/ui/TerminalShell'
import { useLocalizedData } from '@/hooks/useLocalizedData'

const TYPING_SPEED = 65
const DELETING_SPEED = 32
const PAUSE_AFTER_TYPE = 2200
const PAUSE_AFTER_DELETE = 450

type TypePhase = 'deleting' | 'pausing' | 'typing' | 'waiting'

export const TerminalTypewriter: React.FC = () => {
  const { about, siteOwner } = useLocalizedData()
  const phrases = useMemo(() => siteOwner.rotatingSubtitles, [siteOwner.rotatingSubtitles])
  const username = siteOwner.terminalUsername
  const fullName = siteOwner.name.full

  const paragraphs = about.bio
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)

  const [displayText, setDisplayText] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [phase, setPhase] = useState<TypePhase>('typing')

  useEffect(() => {
    if (!phrases.length) return
    const current = phrases[phraseIndex]

    if (phase === 'typing') {
      if (displayText.length < current.length) {
        const t = setTimeout(
          () => {
            setDisplayText(current.slice(0, displayText.length + 1))
          },
          TYPING_SPEED + Math.random() * 25,
        ) // slight jitter feels natural
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('pausing'), 80)
        return () => clearTimeout(t)
      }
    }

    if (phase === 'pausing') {
      const t = setTimeout(() => setPhase('deleting'), PAUSE_AFTER_TYPE)
      return () => clearTimeout(t)
    }

    if (phase === 'deleting') {
      if (displayText.length > 0) {
        const t = setTimeout(() => {
          setDisplayText((prev) => prev.slice(0, -1))
        }, DELETING_SPEED)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => {
          setPhraseIndex((i) => (i + 1) % phrases.length)
          setPhase('typing')
        }, PAUSE_AFTER_DELETE)
        return () => clearTimeout(t)
      }
    }
  }, [displayText, phase, phraseIndex, phrases])

  const prompt = `[${username}@portfolio ~]$`

  const historyLines: { cmd: string; output?: string; prompt: string }[] = [
    {
      cmd: 'whoami',
      output: fullName,
      prompt,
    },
  ]

  const fadeInStyle = (delay: number) => ({
    animation: `fadeIn 0.4s ease ${delay.toString()}s forwards`,
    opacity: 0,
  })

  return (
    <TerminalShell
      bodyClassName="px-4 md:px-5 lg:px-6 py-4 md:py-5 leading-relaxed"
      className="font-mono text-sm"
      title={`${username} — zsh`}
    >
      <p className="text-xs mb-4 text-t-muted!">Last login: {new Date().toDateString()} on ttys001</p>

      {historyLines.map((line, i) => (
        <div className="mb-3" key={i}>
          <div className="flex flex-wrap gap-2 items-center">
            <p className="flex-shrink-0 text-t-prompt!">{line.prompt}</p>
            <p className="text-t-command!">{line.cmd}</p>
          </div>
          {line.output && <p className="mt-0.5 text-t-text!">{line.output}</p>}
        </div>
      ))}

      <div className="mb-5">
        <div className="flex flex-wrap gap-2 items-center mb-2">
          <p className="flex-shrink-0 text-t-prompt!">{prompt}</p>
          <p className="text-t-command!">cat</p>
          <p className="text-t-param!">profile.md</p>
        </div>

        <div className="text-xs pl-1">
          <p className="font-semibold mb-0.5 text-t-highlight!" style={{ ...fadeInStyle(0.05) }}>
            {'# ── '}
            {siteOwner.name.full}
            {' · M.S. Student @ NUAA ──────────────'}
          </p>
          {about.researchTitle && (
            <p className="mb-3 text-t-secondary!" style={{ ...fadeInStyle(0.18) }}>
              {`# ${about.researchTitle}`}
            </p>
          )}

          <div className="flex flex-col gap-2">
            {paragraphs.map((para, i) => (
              <p className="leading-relaxed text-t-text!" key={i} style={{ ...fadeInStyle(0.35 + i * 0.22) }}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap gap-2 items-center">
          <p className="flex-shrink-0 text-t-prompt!">{prompt}</p>
          <p className="text-t-command!">echo</p>
          <p className="text-t-param!">$INTRO</p>
        </div>

        <div className="flex items-center gap-0 min-h-[1.5em] mt-0.5">
          <p className="whitespace-pre text-t-text!">{displayText}</p>
          <div
            className="inline-block rounded-[1px] h-[1.15em] ml-[1px] transition-opacity duration-75 w-[0.58em] bg-t-text!"
            style={{ opacity: 1 }}
          />
        </div>
      </div>
    </TerminalShell>
  )
}
