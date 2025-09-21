import type { ReactElement } from 'react'

import QueryProvider from './query-provider'
import ThemeProvider from './theme-provider'

export default function Providers({ children }: { children: ReactElement }) {
  return (
    <QueryProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </QueryProvider>
  )
}
