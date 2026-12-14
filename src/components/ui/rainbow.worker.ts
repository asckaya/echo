import { createPainter, FRAME_MS } from './rainbow'

interface Init {
  canvas: OffscreenCanvas
  colors: readonly string[]
  dpr: number
  height: number
  opacity: number
  width: number
}

interface Message {
  colors?: readonly string[]
  height?: number
  opacity?: number
  type: 'pause' | 'resize' | 'start' | 'update'
  width?: number
}

let painter: null | ReturnType<typeof createPainter> = null
let canvas: null | OffscreenCanvas = null
let ctx: null | OffscreenCanvasRenderingContext2D = null
let dpr = 1
let visible = true
let frame = 0
let last = 0
let width = 0
let height = 0

const raf =
  typeof requestAnimationFrame === 'function'
    ? requestAnimationFrame
    : (cb: FrameRequestCallback) => setTimeout(() => cb(performance.now()), FRAME_MS)

const loop = (now: number) => {
  frame = raf(loop)
  if (!ctx || !visible || now - last < FRAME_MS) return
  last = now
  painter?.draw(ctx, now)
}

self.onmessage = (event: MessageEvent<Init | Message>) => {
  const data = event.data
  if ('type' in data) {
    if (data.type === 'pause') visible = false
    if (data.type === 'start') {
      visible = true
      if (!frame) frame = raf(loop)
    }
    if (data.type === 'resize' && data.width && data.height && canvas && ctx) {
      width = data.width
      height = data.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      painter?.resize(width, height)
    }
    if (data.type === 'update' && data.colors) {
      painter = createPainter(data.colors, data.opacity ?? 0.5)
      painter.resize(width, height)
    }
    return
  }

  canvas = data.canvas
  ctx = canvas.getContext('2d')
  dpr = data.dpr
  painter = createPainter(data.colors, data.opacity)
  width = data.width
  height = data.height
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  painter.resize(width, height)
  if (!frame) frame = raf(loop)
}
