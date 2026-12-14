const BASE = import.meta.env.BASE_URL || '/'
const BASE_DIR = BASE.endsWith('/') ? BASE : `${BASE}/`

export function withBase(path: string): string
export function withBase(path: string | undefined): string | undefined
export function withBase(path: undefined): undefined
export function withBase(path?: string) {
  if (!path) return path
  return BASE_DIR + (path.startsWith('/') ? path.slice(1) : path)
}

export const linkIcon = (url: string): string => {
  if (!url) return 'lucide:external-link'
  if (url.includes('github.com')) return 'mdi:github'
  if (url.includes('medium.com')) return 'simple-icons:medium'
  if (url.includes('youtu.be') || url.includes('youtube.com')) return 'simple-icons:youtube'
  if (url.includes('zhihu.com')) return 'simple-icons:zhihu'
  if (url.includes('csdn.net')) return 'simple-icons:csdn'
  return 'lucide:external-link'
}
