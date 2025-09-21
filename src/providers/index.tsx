import type { ReactElement } from 'react'

import ThemeProvider from './theme-provider'

export default function Providers({ children }: { children: ReactElement }) {
  return <ThemeProvider>{children}</ThemeProvider>
}
