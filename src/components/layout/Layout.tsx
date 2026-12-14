import type { ReactNode } from 'react'

import Navbar from '@/components/layout/Navbar'
import { useColorMode } from '@/hooks/useColorMode'

const Layout = ({ children }: { children: ReactNode }) => {
  const { colorMode } = useColorMode()

  return (
    <div
      className={
        colorMode === 'dark'
          ? 'dark-theme min-h-screen w-full overflow-x-hidden'
          : 'min-h-screen w-full overflow-x-hidden'
      }
    >
      <Navbar />
      <main className="block w-full px-3 md:px-4 lg:px-6">{children}</main>
    </div>
  )
}

export default Layout
