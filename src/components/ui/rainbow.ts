export const CELLS = 48
export const TICK_MS = 80
export const FADE_MS = 300
export const FRAME_MS = 25

const EASE = Array.from({ length: 65 }, (_, i) => {
  const t = i / 64
  const u = 1 - t
  return 3 * u * u * t * 0.25 + 3 * u * t * t * 0.25 + t * t * t
})

const ease = (t: number) => EASE[Math.round(Math.min(1, Math.max(0, t)) * 64)]

export const parseHex = (color: string) =>
  [0, 2, 4].map((i) => parseInt(color.replace('#', '').slice(i, i + 2), 16)) as [number, number, number]

export interface Painter {
  draw: (ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D, now: number) => void
  resize: (width: number, height: number) => void
}

interface Cell {
  from: Rgb
  fromAlpha: number
  t0: number
  to: Rgb
  toAlpha: number
}

type Rgb = [number, number, number]

export const createPainter = (hexColors: readonly string[], opacity: number): Painter => {
  const colors = hexColors.map(parseHex)
  const alphaAt = (i: number, tick: number) => opacity + 0.15 * Math.abs(Math.sin((i + tick * 0.8) * 0.4))
  const cells: Cell[] = Array.from({ length: CELLS }, (_, i) => ({
    from: colors[i % colors.length],
    fromAlpha: alphaAt(i, 0),
    t0: 0,
    to: colors[i % colors.length],
    toAlpha: alphaAt(i, 0),
  }))

  let width = 0
  let height = 0
  let tick = -1

  return {
    draw(ctx, now) {
      if (!width) return
      const next = Math.floor(now / TICK_MS)
      if (next !== tick) {
        tick = next
        const at = tick * TICK_MS
        for (let i = 0; i < CELLS; i++) {
          const cell = cells[i]
          const k = ease((at - cell.t0) / FADE_MS)
          cell.from = cell.from.map((c, j) => Math.round(c + (cell.to[j] - c) * k)) as Rgb
          cell.fromAlpha += (cell.toAlpha - cell.fromAlpha) * k
          cell.to = colors[(i + tick) % colors.length]
          cell.toAlpha = alphaAt(i, tick)
          cell.t0 = at
        }
      }

      ctx.clearRect(0, 0, width, height)
      const cellW = width / CELLS
      for (let i = 0; i < CELLS; i++) {
        const cell = cells[i]
        const k = ease((now - cell.t0) / FADE_MS)
        const [r, g, b] = cell.from.map((c, j) => Math.round(c + (cell.to[j] - c) * k))
        ctx.globalAlpha = cell.fromAlpha + (cell.toAlpha - cell.fromAlpha) * k
        ctx.fillStyle = `rgb(${r.toString()}, ${g.toString()}, ${b.toString()})`
        const x = Math.round(i * cellW)
        ctx.fillRect(x, 0, Math.round((i + 1) * cellW) - x, height)
      }
      ctx.globalAlpha = 1
    },
    resize(w, h) {
      width = w
      height = h
    },
  }
}
