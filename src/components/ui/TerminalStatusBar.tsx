import { Icon } from '@iconify/react'
import { useQuery } from '@tanstack/react-query'
import { Cpu, GitBranch, Layers, Wifi } from 'lucide-react'
import { useEffect, useRef } from 'react'

import { useLocalizedData } from '@/hooks/useLocalizedData'

interface GitHubUser {
  followers: number
  public_repos: number
}

const LoadValue = () => {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const timer = setInterval(() => {
      if (ref.current) ref.current.textContent = (0.7 + Math.random() * 0.4).toFixed(2)
    }, 3000)
    return () => clearInterval(timer)
  }, [])
  return (
    <span className="font-bold text-t-warning!" ref={ref}>
      0.85
    </span>
  )
}

export const TerminalStatusBar = ({ compact }: { compact?: boolean }) => {
  const { siteOwner } = useLocalizedData()

  const { data } = useQuery<GitHubUser | null>({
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
    <div className="flex items-center justify-between w-full font-mono text-[9px] md:text-[10px] whitespace-nowrap overflow-hidden">
      <div className="flex items-center gap-3 md:gap-4">
        <div className="flex items-center gap-1 flex-shrink-0">
          <GitBranch className="w-2.5 h-2.5 text-t-command!" />
          <span className="font-bold text-t-text!">main</span>
        </div>
        {!compact && (
          <div className="hidden sm:flex items-center gap-1.5">
            <Icon className="w-3 h-3 text-t-secondary!" icon="mdi:github" />
            <span className="text-t-secondary!">repos:</span>
            <span className="font-bold text-t-highlight!">{data ? data.public_repos : '...'}</span>
          </div>
        )}
        {!compact && (
          <div className="hidden md:flex items-center gap-1.5">
            <Layers className="w-3 h-3 text-t-info!" />
            <span className="text-t-secondary!">nodes:</span>
            <span className="font-bold text-t-highlight!">1,244</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        <div className="flex items-center gap-1 flex-shrink-0">
          <Cpu className="w-2.5 h-2.5 text-t-warning!" />
          {!compact && <span className="hidden sm:inline text-t-secondary!">load:</span>}
          <LoadValue />
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <Wifi className="w-2.5 h-2.5 text-t-success!" />
          {!compact && <span className="hidden sm:inline text-t-secondary!">status:</span>}
          <span className="font-bold animate-pulse text-t-success!">{compact ? 'ON' : 'ONLINE'}</span>
        </div>
        {!compact && (
          <div className="hidden lg:flex items-center gap-1.5 border-l pl-3 border-t-border!">
            <span className="text-t-secondary!">UTF-8</span>
          </div>
        )}
      </div>
    </div>
  )
}
