import React, { memo } from 'react'

import { useColorMode } from '@/hooks/useColorMode'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import { cn } from '@/lib/utils'
import { useActiveTheme } from '@/themes'

export const CommandPrompt = memo<{
  className?: string
  type?: 'arrow' | 'dollar' | 'hash'
}>(({ className, type = 'dollar' }) => {
  const chars = { arrow: '>', dollar: '$', hash: '#' }
  const colors = { arrow: 'text-cyan-400', dollar: 'text-yellow-400', hash: 'text-pink-400' }

  return <span className={cn('font-mono font-bold mr-2 select-none', colors[type], className)}>{chars[type]}</span>
})

CommandPrompt.displayName = 'CommandPrompt'

interface SyntaxTextProps {
  children: React.ReactNode
  className?: string
  type: 'comment' | 'function' | 'keyword' | 'property' | 'punctuation' | 'string' | 'variable'
}

export const SyntaxText = memo<SyntaxTextProps>(({ children, className, type }) => {
  const { colorMode } = useColorMode()
  const isDark = colorMode === 'dark'
  const theme = useActiveTheme()
  const tc = theme.terminal.colors(isDark)

  const colorMap = {
    comment: tc.secondary, // opacity managed via CSS usually
    function: tc.highlight, // e.g., Terminal
    keyword: tc.command, // e.g., const, new
    property: tc.param, // e.g., .name
    punctuation: tc.secondary, // e.g., =, (, )
    string: tc.success, // e.g., 'research'
    variable: tc.prompt, // e.g., siteOwner
  }

  return (
    <span className={cn('font-mono', className)} style={{ color: colorMap[type] }}>
      {children}
    </span>
  )
})

SyntaxText.displayName = 'SyntaxText'

export const TerminalDivider = memo<{
  className?: string
  variant?: 'dashed' | 'solid'
}>(({ className, variant = 'dashed' }) => (
  <div
    className={cn(
      'w-full my-4 border-border/50',
      variant === 'dashed' ? 'border-t border-dashed' : 'border-t',
      className,
    )}
  />
))

TerminalDivider.displayName = 'TerminalDivider'

export const StatusGroup = memo<{
  children: React.ReactNode
  className?: string
}>(({ children, className }) => <div className={cn('flex items-center gap-3', className)}>{children}</div>)

StatusGroup.displayName = 'StatusGroup'

export const StatusSegment = memo<{
  className?: string
  dotColor?: string
  icon?: React.ReactNode
  label?: React.ReactNode
  value?: React.ReactNode
  valueClassName?: string
}>(({ className, dotColor, icon, label, value, valueClassName }) => (
  <div className={cn('flex items-center gap-1.5', className)}>
    {dotColor && <span className={cn('text-[8px] animate-pulse', dotColor)}>●</span>}
    {icon && <span className="opacity-70">{icon}</span>}
    {label && <span className="opacity-60">{label}</span>}
    {value && <span className={cn('font-bold', valueClassName)}>{value}</span>}
  </div>
))

StatusSegment.displayName = 'StatusSegment'

export const StatusSeparator = memo<{
  children?: React.ReactNode
  className?: string
}>(({ children = '|', className }) => <span className={cn('opacity-20 select-none px-1', className)}>{children}</span>)

StatusSeparator.displayName = 'StatusSeparator'

export interface TerminalInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  prompt?: string
  promptClassName?: string
}

export const TerminalInput = memo<TerminalInputProps>(({ className, prompt, promptClassName, ...props }) => {
  const { siteOwner } = useLocalizedData()
  const activePrompt = prompt ?? siteOwner.terminalPrompt

  return (
    <div className={cn('flex items-center w-full font-mono text-xs', className)}>
      <span className={cn('mr-2 flex-shrink-0 opacity-70', promptClassName)}>{activePrompt}</span>
      <input
        className="flex-1 bg-transparent border-none outline-none focus:ring-0 p-0 text-xs font-mono placeholder:opacity-40"
        {...props}
      />
      <div className="ml-1 h-3.5 w-1.5 bg-primary/80 animate-blink flex-shrink-0" />
    </div>
  )
})

TerminalInput.displayName = 'TerminalInput'
