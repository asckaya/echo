// Builds src/assets/icons.json with only the icons the site references, so
// @iconify/react never hits api.iconify.design at runtime.
import fs from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'

const require = createRequire(import.meta.url)
const ICON = /(fa6-solid|fa6-brands|simple-icons|mdi|lucide):[a-z0-9-]+/g

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return walk(path)
    return /\.(mdx?|json|tsx?)$/.test(entry.name) ? [path] : []
  })

const refs = new Set()
for (const file of [...walk('src'), ...walk('content')]) {
  for (const match of fs.readFileSync(file, 'utf8').matchAll(ICON)) refs.add(match[0])
}

const collections = {}
for (const ref of [...refs].sort()) {
  const [prefix, name] = ref.split(':')
  if (prefix === '@iconify') continue
  const set = require(`@iconify-json/${prefix}/icons.json`)
  const icon = set.icons[name] ?? set.aliases?.[name]
  if (!icon) throw new Error(`missing icon ${ref}`)

  collections[prefix] ??= { height: set.height, icons: {}, prefix, width: set.width }
  collections[prefix].icons[name] = icon
}

fs.mkdirSync('src/assets', { recursive: true })
fs.writeFileSync('src/assets/icons.json', JSON.stringify(collections) + '\n')

const count = Object.values(collections).reduce((n, c) => n + Object.keys(c.icons).length, 0)
console.log(`wrote ${count} icons across ${Object.keys(collections).length} sets`)
