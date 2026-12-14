import { useEffect, useRef } from 'react'

const format = (date: Date) =>
  date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    hour12: false,
    minute: '2-digit',
    second: '2-digit',
  })

export const Clock = ({ className }: { className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const paint = () => {
      if (ref.current) ref.current.textContent = format(new Date())
    }
    paint()
    const timer = setInterval(paint, 1000)
    return () => clearInterval(timer)
  }, [])

  return <span className={className} ref={ref} />
}
