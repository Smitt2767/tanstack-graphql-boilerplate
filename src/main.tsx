import ReactDOM from 'react-dom/client';

import { RouterProvider } from '@tanstack/react-router';

// Import the generated route tree

import '@/lib/i18n';
import '@/styles.css';

import { useMemo } from 'react';

import Providers from '@/providers/index.tsx';
import reportWebVitals from '@/reportWebVitals.ts';

import Loader from './components/loader';
import usePermissions from './hooks/permissions/use-permissions';
import { router } from './lib/router';
import { useAuth } from './providers/auth-provider';

const rootElement = document.getElementById('app');

function InnerApp() {
  const auth = useAuth();
  const permissions = usePermissions();

  const routerContext = useMemo(
    () => ({ auth, permissions }),
    [auth, permissions],
  );

  if (auth.isLoading) {
    return (
      <div className='flex min-h-screen flex-col'>
        <Loader />
      </div>
    );
  }

  return <RouterProvider router={router} context={routerContext} />;
}

function App() {
  return (
    <Providers>
      <InnerApp />
    </Providers>
  );
}

if (rootElement && !rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}

reportWebVitals();
