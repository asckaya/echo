import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { SyntaxText } from './TerminalSyntax'

const SYNTAX_SPANS = [
  'keyword',
  'variable',
  'punctuation',
  'keyword',
  'function',
  'punctuation',
  'string',
  'punctuation',
] as const

const CLASS_SPANS = [
  'text-t-param!',
  'font-bold text-t-prompt!',
  'text-t-secondary!',
  'text-t-param!',
  'font-bold text-t-command!',
  'text-t-secondary!',
  'text-t-highlight!',
  'text-t-secondary!',
] as const

interface TerminalTitleProps {
  arg: string
  fn: string
  name: string
  scheme?: 'class' | 'syntax'
}

export const TerminalTitle = ({ arg, fn, name, scheme = 'syntax' }: TerminalTitleProps) => {
  const parts = ['const ', name, ' = ', 'new ', fn, '(', `'${arg}'`, ')']

  return (
    <div className="flex items-center gap-1">
      {parts.map((part, i) =>
        scheme === 'syntax' ? (
          <SyntaxText className={i === 1 ? 'font-bold' : undefined} key={i} type={SYNTAX_SPANS[i]}>
            {part}
          </SyntaxText>
        ) : (
          <span className={CLASS_SPANS[i]} key={i}>
            {part}
          </span>
        ),
      )}
    </div>
  )
}

export const TouchBarSummary = ({
  children,
  className = 'truncate text-t-secondary!',
  username,
}: {
  children: ReactNode
  className?: string
  username: string
}) => (
  <div className={className}>
    <span className="font-bold text-t-prompt!">{username}</span>
    <span className="mx-1 text-t-border!">·</span>
    {children}
  </div>
)

interface FilterSelectProps {
  backgroundColor: string
  borderColor: string
  className?: string
  onValueChange: (value: string) => void
  options: { label: string; value: string }[]
  paramColor: string
  value: string
  wrapperClassName: string
}

export const FilterSelect = ({
  backgroundColor,
  borderColor,
  className,
  onValueChange,
  options,
  paramColor,
  value,
  wrapperClassName,
}: FilterSelectProps) => {
  const chevron = `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${encodeURIComponent(paramColor)}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>')`

  return (
    <div className={wrapperClassName}>
      <select
        className={cn(
          'w-full h-[34px] px-2.5 pr-6 text-[11px] font-mono rounded-md border outline-none cursor-pointer appearance-none',
          className,
        )}
        onChange={(e) => onValueChange(e.target.value)}
        style={{
          backgroundColor,
          backgroundImage: chevron,
          backgroundPosition: 'right 8px center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '12px',
          borderColor,
          color: paramColor,
        }}
        value={value}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export const StatTile = ({ className, label, value }: { className: string; label: string; value: number }) => (
  <div>
    <div className="text-[10px] uppercase tracking-wider text-t-info!">{label}</div>
    <div className={cn('text-xl font-bold', className)}>{value}</div>
  </div>
)
