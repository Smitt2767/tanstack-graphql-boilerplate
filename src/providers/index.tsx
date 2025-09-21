import type { ReactElement } from 'react'

import QueryProvider from '@/providers/query-provider'
import ThemeProvider from '@/providers/theme-provider'

export default function Providers({ children }: { children: ReactElement }) {
  return (
    <QueryProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </QueryProvider>
  )
}
