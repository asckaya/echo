import { useCallback } from 'react'

import * as m from '@/paraglide/messages'

export type MessageKey = keyof typeof m

export function useT() {
  const t = useCallback((key: string, fallback?: string): string => {
    const normalizedKey = key.replace(/\./g, '_') as MessageKey

    if (normalizedKey in m) {
      const messageFn = m[normalizedKey]
      if (typeof messageFn === 'function') {
        return (messageFn as () => string)()
      }
    }

    return fallback ?? key
  }, [])

  return { t }
}
