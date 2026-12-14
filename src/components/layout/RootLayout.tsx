import { Outlet } from '@tanstack/react-router'
import { domAnimation, LazyMotion } from 'motion/react'
import { useState } from 'react'
import { Toaster } from 'sonner'

import Layout from '@/components/layout/Layout'
import SplashScreen from '@/components/layout/SplashScreen'
import { CommandPalette } from '@/components/ui/CommandPalette'
import { useColorMode } from '@/hooks/useColorMode'
import { ThemeInjector } from '@/themes'

export function RootLayout() {
  const { colorMode } = useColorMode()
  const [showSplash, setShowSplash] = useState(() => !sessionStorage.getItem('splash-seen'))

  return (
    <LazyMotion features={domAnimation} strict>
      {showSplash && (
        <SplashScreen
          onComplete={() => {
            setShowSplash(false)
            sessionStorage.setItem('splash-seen', 'true')
          }}
        />
      )}
      <ThemeInjector />
      <Toaster position="top-right" theme={colorMode === 'dark' ? 'dark' : 'light'} />
      <Layout>
        <Outlet />
      </Layout>
      <CommandPalette />
    </LazyMotion>
  )
}
