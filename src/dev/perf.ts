import { onCLS, onFCP, onINP, onLCP, onTTFB } from 'web-vitals'

const params = new URLSearchParams(location.search)

if (params.has('scan')) {
  void import('react-scan').then(({ scan }) => scan({ enabled: true }))
}

if (params.has('perf')) {
  const panel = document.createElement('div')
  panel.style.cssText =
    'position:fixed;bottom:12px;left:12px;z-index:99999;padding:8px 10px;border-radius:8px;' +
    'font:11px/1.5 ui-monospace,monospace;background:#0b0e14e6;color:#cdd6f4;' +
    'border:1px solid #45475a;pointer-events:none;white-space:pre;backdrop-filter:blur(6px)'
  document.body.append(panel)

  const vitals = new Map<string, number>()
  const report = ({ name, value }: { name: string; value: number }) => {
    vitals.set(name, Math.round(value))
    render()
  }
  onCLS(report)
  onFCP(report)
  onINP(report)
  onLCP(report)
  onTTFB(report)

  let longTasks = 0
  let longTaskMs = 0
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      longTasks++
      longTaskMs += entry.duration
    }
  }).observe({ entryTypes: ['longtask'] })

  let frames = 0
  let last = performance.now()
  let fps = 0
  const render = () => {
    const stats = [...vitals].map(([k, v]) => `${k.toLowerCase()}:${v.toString()}`).join('  ')
    panel.textContent = `fps:${fps.toFixed(0)}  long:${longTasks.toString()}/${longTaskMs.toFixed(0)}ms\n${stats}`
  }
  const tick = (now: number) => {
    frames++
    if (now - last >= 500) {
      fps = (frames * 1000) / (now - last)
      frames = 0
      last = now
      render()
    }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
