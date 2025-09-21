import type { ReactElement } from 'react'

import QueryProvider from '@/providers/query-provider'
import ThemeProvider from '@/providers/theme-provider'

import AuthProvider from './auth-provider'

export default function Providers({ children }: { children: ReactElement }) {
  return (
    <QueryProvider>
      <AuthProvider>
        <ThemeProvider>{children}</ThemeProvider>
      </AuthProvider>
    </QueryProvider>
  )
}
