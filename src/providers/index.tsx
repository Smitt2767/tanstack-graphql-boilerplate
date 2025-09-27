import type { ReactElement } from 'react';

import { I18nextProvider } from 'react-i18next';

import i18n from '@/lib/i18n';
import QueryProvider from '@/providers/query-provider';
import ThemeProvider from '@/providers/theme-provider';

import AuthProvider from './auth-provider';

export default function Providers({ children }: { children: ReactElement }) {
  return (
    <I18nextProvider i18n={i18n}>
      <QueryProvider>
        <AuthProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </AuthProvider>
      </QueryProvider>
    </I18nextProvider>
  );
}
