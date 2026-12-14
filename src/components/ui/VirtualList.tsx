import type { CSSProperties, ReactNode, RefObject } from 'react'

import { useVirtualizer } from '@tanstack/react-virtual'
import { useRef } from 'react'

export interface RowAttrs {
  'data-index': number
  key: string
  ref: (element: HTMLDivElement | null) => void
  style: CSSProperties
}

interface VirtualListProps<T> {
  className: string
  contentClassName?: string
  empty?: ReactNode
  estimateSize: (index: number) => number
  getKey: (item: T, index: number) => string
  header?: ReactNode
  items: T[]
  minHeight?: string
  renderRow: (item: T, index: number, attrs: RowAttrs) => ReactNode
  scrollRef?: RefObject<HTMLDivElement | null>
}

export const VirtualList = <T,>({
  className,
  contentClassName,
  empty,
  estimateSize,
  getKey,
  header,
  items,
  minHeight,
  renderRow,
  scrollRef,
}: VirtualListProps<T>) => {
  const localRef = useRef<HTMLDivElement>(null)
  const ref = scrollRef ?? localRef
  const virtualizer = useVirtualizer({
    count: items.length,
    estimateSize,
    getScrollElement: () => ref.current,
    overscan: 5,
    useFlushSync: false,
  })

  const spacer: CSSProperties = {
    height: `${virtualizer.getTotalSize().toString()}px`,
    left: 0,
    position: 'relative',
    width: '100%',
    ...(minHeight ? { minHeight } : {}),
  }

  return (
    <div className={className} ref={ref}>
      {header}
      <div className={contentClassName ?? ''}>
        <div style={spacer}>
          {virtualizer.getVirtualItems().map((virtualItem) => {
            const item = items[virtualItem.index]
            const attrs: RowAttrs = {
              'data-index': virtualItem.index,
              key: getKey(item, virtualItem.index),
              ref: virtualizer.measureElement,
              style: {
                left: 0,
                position: 'absolute',
                top: 0,
                transform: `translateY(${virtualItem.start.toString()}px)`,
                width: '100%',
              },
            }
            return renderRow(item, virtualItem.index, attrs)
          })}
        </div>
      </div>
      {empty}
    </div>
  )
}
