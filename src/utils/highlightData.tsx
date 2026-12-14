import type { ReactNode } from 'react'

export const HLC = { kw: 'var(--t-command)', num: 'var(--t-highlight)', str: 'var(--t-success)' }

const PATTERN =
  /(\b(?:V\d+(?:\.\d+)*)|\d+(?:[.,]\d+)*\s*(?:%|[xX]|\+|K|M|k|B|GB|MB|TB|ms|s|px)?\b)|("[^"]+"|'[^']+')|(\b[A-Z][A-Z0-9_]{1,}(?:[-/][A-Z0-9]+)*\b)/g

const cache = new Map<string, ReactNode>()
const CACHE_LIMIT = 600

export function highlightData(text: string, c: { kw: string; num: string; str: string }): ReactNode {
  if (!text) return null
  const key = `${c.kw}|${c.num}|${c.str}|${text}`
  const hit = cache.get(key)
  if (hit !== undefined) return hit

  const parts: ReactNode[] = []
  let last = 0
  let index = 0
  for (const match of text.matchAll(PATTERN)) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    const color = match[1] ? c.num : match[2] ? c.str : c.kw
    parts.push(
      <span key={index++} style={{ color, fontWeight: match[1] ? 600 : 500 }}>
        {match[0]}
      </span>,
    )
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))

  const result = <>{parts}</>
  if (cache.size >= CACHE_LIMIT) cache.clear()
  cache.set(key, result)
  return result
}
