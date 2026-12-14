import { useEffect, useRef } from 'react'

import { useActiveTheme } from '@/themes'

import { createPainter, FRAME_MS } from './rainbow'

interface Paint {
  height: number
  painter: ReturnType<typeof createPainter>
  width: number
  worker: null | Worker
}

interface RainbowBarProps {
  className?: string
  height?: string
  opacity?: number
}

const paints = new WeakMap<HTMLCanvasElement, Paint>()

const canOffload = () => typeof Worker !== 'undefined' && 'transferControlToOffscreen' in HTMLCanvasElement.prototype

/**
 * Colour-cycling terminal strip. Painted to a canvas — inside a worker via OffscreenCanvas where
 * supported, so the animation never touches the main thread. The DOM equivalent repaints 48
 * transitioning cells every frame, which alone cost ~75% of the idle main-thread budget.
 */
export const RainbowBar = ({ className = '', height = '3px', opacity = 0.5 }: RainbowBarProps) => {
  const { rainbow } = useActiveTheme().terminal
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const latest = useRef({ opacity, rainbow })

  useEffect(() => {
    latest.current = { opacity, rainbow }
    const paint = canvasRef.current ? paints.get(canvasRef.current) : undefined
    if (!paint) return
    paint.worker?.postMessage({ colors: rainbow, opacity, type: 'update' })
    paint.painter = createPainter(rainbow, opacity)
    paint.painter.resize(paint.width, paint.height)
  }, [rainbow, opacity])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const { opacity: initialOpacity, rainbow: initialColors } = latest.current
    const dpr = window.devicePixelRatio || 1
    const offload = canOffload()
    let width = 0
    let heightPx = 0
    let visible = true
    let frame = 0
    let last = 0
    const ctx: CanvasRenderingContext2D | null = offload ? null : canvas.getContext('2d')

    let paint = paints.get(canvas)
    if (!paint) {
      paint = {
        height: 0,
        painter: createPainter(initialColors, initialOpacity),
        width: 0,
        worker: offload
          ? new Worker(new URL('./rainbow.worker.ts', import.meta.url), { type: 'module' })
          : null,
      }
      if (paint.worker) {
        const offscreen = canvas.transferControlToOffscreen()
        paint.worker.postMessage(
          { canvas: offscreen, colors: initialColors, dpr, height: 1, opacity: initialOpacity, width: 1 },
          [offscreen],
        )
      }
      paints.set(canvas, paint)
    }

    const { worker } = paint

    const resize = () => {
      if (!width || !heightPx) return
      paint.width = width
      paint.height = heightPx
      if (worker) {
        worker.postMessage({ height: heightPx, type: 'resize', width })
        return
      }
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(heightPx * dpr)
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
      paint.painter.resize(width, heightPx)
    }

    const observer = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width
      heightPx = entry.contentRect.height
      resize()
    })
    observer.observe(canvas)

    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden
      worker?.postMessage({ type: visible ? 'start' : 'pause' })
    })
    viewport.observe(canvas)

    if (!worker) {
      const draw = (now: number) => {
        frame = requestAnimationFrame(draw)
        if (!visible || !ctx || now - last < FRAME_MS) return
        last = now
        paint.painter.draw(ctx, now)
      }
      frame = requestAnimationFrame(draw)
    }

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      viewport.disconnect()
      // StrictMode re-runs effects on the same element; only tear down once the canvas is detached.
      setTimeout(() => {
        if (canvas.isConnected) return
        paints.delete(canvas)
        paint.worker?.terminate()
      }, 0)
    }
  }, [])

  return (
    <canvas aria-hidden="true" className={`block w-full ${className}`} data-rainbow ref={canvasRef} style={{ height }} />
  )
}
