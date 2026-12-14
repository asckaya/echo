# Agent Notes

## Welcome

This document tracks project-specific constraints and patterns to ensure consistency across AI agent sessions. **Do not commit this file.**

---

## Repo Shape & Architecture

### Modern Web Stack

- **Core**: **Vite 8** + **React 19** (Strict Mode).
- **Routing**: **TanStack Router** (`@tanstack/react-router`) with type-safe routing.
- **Data Fetching**: **TanStack Query v5** (`@tanstack/react-query`) for all async data. Use `useQuery` with `staleTime` and explicit types.
- **UI Components**: **Shadcn UI** (Radix-based) + **Lucide React** for icons.
- **Styling**: **Tailwind CSS v4** (CSS-driven configuration) + Vanilla CSS Variables.
- **Animation**: **Motion v15** (`motion/react`), loaded through `LazyMotion` + `m` (never `motion.*`). Prefer `useAnimate` for sequences, springs for tactile feedback.
- **`mcp-server/`**: Standalone Node.js MCP server providing academic management tools.

### The Data Pipeline (Reactive Content)

Strict **Content-First** architecture:

1. **Source**: `content/` contains JSON/MDX files.
   - Root files = English.
   - `content/zh/` = Chinese counterparts (mirrored structure).
2. **Aggregation**: `src/data/index.ts` imports JSON/MDX statically, validates with the Zod schemas in `src/schemas/index.ts` (`parse()` **throws** on mismatch), and builds one cached bundle per locale.
3. **Consumption**: Components **MUST ONLY** read content via `useLocalizedData()` (pages/sections) or `getLocalizedData(lang)` (non-React code). There is no `site.config.ts` any more.

---

## Theme & Aesthetic System

### 1. Custom Theme Engine

Three files, no per-theme modules:

- `src/themes/engine.ts` — `buildTheme(spec)` derives the full `Theme` (terminal palette, CSS vars, badges, category colours) from one declarative spec.
- `src/themes/palettes.ts` — the 11 themes as data (`colors` tuple in `TERMINAL_KEYS` order + overrides).
- `src/themes/registry.ts` / `store.ts` / `index.ts` — built themes, persisted zustand state (`applyTheme`, `applyThemeVars`), public hooks.
- **Variable-Driven**: terminal colours are exposed as `--t-*` CSS vars, mapped to Tailwind tokens (`--color-t-command` → `text-t-command`). Prefer these tokens; avoid re-introducing inline `style={{ color }}`.
- **`ThemeInjector`**: writes the active theme's variables to `:root`.
- **Switching themes**: `setTheme` in the store with a View Transitions ripple.

### 2. Terminal Aesthetics

- **Typography**: Primary font is `Maple Mono` (monospaced) with CN support.
- **Visual Atoms**: CRT scanlines overlay (`body::before` in `index.css`), RGB light bars (`RainbowBar` paints through `OffscreenCanvas` inside a worker), prompt syntax prefix (`username@projects:~$`).
- **Shared chrome**: every terminal page reuses `ui/TerminalParts.tsx` (`TerminalTitle`, `TouchBarSummary`, `FilterSelect`, `StatTile`); long lists go through `ui/VirtualList.tsx` (`renderRow(item, index, attrs)` — spread `attrs` on the row wrapper). Add new chrome there, not per page.
- **Transitions**: Theme switching uses circular ripple transitions via `::view-transition`.

---

## Animation System

All micro-interactions and entrances use `src/components/animations/MotionList.tsx`:

- **`MotionList`**: Staggered entrance for lists/grids. Use `staggerDelay={0.1}`.
- **`MotionBox`**: Fade + slide-up entrance wrapper for single items.
- **`MotionHover`**: Spring-physics scaling (1.05x) and lift (-2px) on hover/tap.

---

## Coding Standards & Linting

### Strict ESLint Configuration

The project uses **ESLint 10** with `typescript-eslint` strict type-checked rules:

- **Type Imports**: Use `@typescript-eslint/consistent-type-imports` with `fixStyle: 'inline-type-imports'`.
- **Sorting**: `eslint-plugin-perfectionist` enforces natural sorting for imports, objects, and types.
- **Banned Patterns**:
  - `no-explicit-any`: **Error**. Always define interfaces in `src/types/` or use Zod types.
  - `no-console`: **Error** (except `warn` and `error`).
  - Underscore-prefixed variables (`_var`): **Banned**.
- **Hooks**: `react-hooks/exhaustive-deps` is an **Error**, not a warning.

### Responsiveness & Performance

- **Tailwind-First**: Use Tailwind responsive prefixes (`md:`, `lg:`, etc.). Avoid JS-based breakpoints.
- **Purity**: Hooks and components must be pure. Impure calls (`Date.now()`, `Math.random()`) inside component bodies are banned.
- **Ticking values**: never re-render on a timer. Write to a ref's `textContent` (see `ui/Clock.tsx`, `TerminalStatusBar`) or to a canvas (see `ui/RainbowBar.tsx`).
- **Filtering**: search input state stays immediate; derive filtered lists from `useDeferredValue(query)` so typing never blocks on list work.
- **Profiling**: `?perf` shows FPS / long tasks / Core Web Vitals, `?scan` enables react-scan. Both are dev-only (`src/dev/perf.ts`).

### Localization (i18n)

- **UI & Content**: Powered by **Paraglide JS**.
  - Use `getLocale()` and `setLocale()` from `@/paraglide/runtime`.
  - Import translation functions from `@/paraglide/messages`.
  - For dynamic keys or fallbacks, use the custom `useT()` hook.
- **Strict Typing**: Paraglide's generated JS uses JSDoc; we maintain manual `.d.ts` files in `src/paraglide/` to ensure zero `any` types in components.
- **Parity**: Maintain 1:1 parity between `content/` and `content/zh/`.

---

## Branding & Compliance

- **Attribution**: The **footer** and **navbar logo** should reflect the "Echo" project name.
- **Repo Links**: All Echo references in source point to `https://github.com/asckaya/Echo`.

---

## Tooling & Validation

- **`pnpm validate`**: Checks basic content integrity.
- **`pnpm validate:deep`**: Performs deep schema validation for all content files.
- **MCP Server**: Use specialized tools like `add_publication` or `add_project` for content management.

---

_Last Updated: 2026-12-13_
