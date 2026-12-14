import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import React from 'react'
import ReactDOM from 'react-dom/client'

import NotFound from './components/pages/NotFound'
import { RouteError } from './components/pages/RouteError'
import { activateLocale, loadLocale } from './data'
import './styles/index.css'
import './utils/icons'
import { getLocale } from './paraglide/runtime'
import { ColorModeProvider } from './providers/ColorModeProvider'
import { routeTree } from './routeTree.gen'

const router = createRouter({
  basepath: import.meta.env.BASE_URL,
  defaultErrorComponent: ({ error }) => <RouteError error={error} />,
  defaultNotFoundComponent: () => <NotFound />,
  defaultPreload: 'intent',
  defaultPreloadDelay: 50,
  defaultPreloadStaleTime: 0,
  defaultViewTransition: true,
  routeTree,
  scrollRestoration: true,
})

if (typeof window !== 'undefined') {
  window.addEventListener('click', (e) => {
    document.documentElement.style.setProperty('--click-x', `${e.clientX.toString()}px`)
    document.documentElement.style.setProperty('--click-y', `${e.clientY.toString()}px`)
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

if (import.meta.env.DEV) void import('@/dev/perf')

const queryClient = new QueryClient()

const rootElement = document.getElementById('root')

if (rootElement) {
  void loadLocale(getLocale()).then((bundle) => {
    activateLocale(bundle)
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <QueryClientProvider client={queryClient}>
          <ColorModeProvider>
            <RouterProvider router={router} />
          </ColorModeProvider>
        </QueryClientProvider>
      </React.StrictMode>,
    )
  })
}
