import { TanstackDevtools } from '@tanstack/react-devtools';
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
} from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';
import { useTranslation } from 'react-i18next';
import { toast, Toaster } from 'sonner';
import { useRegisterSW } from 'virtual:pwa-register/react';

import type { RouterContext } from '@/types';
import { t } from '@/lib/i18n';

function RootLayout() {
  const { t: tComponent } = useTranslation();

  const { updateServiceWorker } = useRegisterSW({
    onNeedRefresh() {
      toast(tComponent('app.serviceWorker.newVersionTitle'), {
        description: tComponent('app.serviceWorker.newVersionDescription'),
        action: {
          label: tComponent('app.serviceWorker.reloadLabel'),
          onClick: () => {
            updateServiceWorker(true);
          },
        },
        duration: Infinity,
        position: 'top-center',
        id: 'app-new-version-available',
      });
    },
  });

  return (
    <>
      <HeadContent />
      <div className='flex min-h-screen flex-col'>
        <main className='grid grow p-4'>
          <Outlet />
        </main>
      </div>
      <Toaster closeButton />
      <TanstackDevtools
        config={{
          position: 'bottom-left',
        }}
        plugins={[
          {
            name: 'Tanstack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </>
  );
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
  head() {
    return {
      meta: [
        {
          name: 'description',
          content: t('app.description'),
        },
        {
          title: t('app.title'),
        },
        {
          name: 'apple-mobile-web-app-title',
          content: t('app.shortName'),
        },
        {
          property: 'og:title',
          content: t('app.title'),
        },
        {
          property: 'og:description',
          content: t('app.description'),
        },
        {
          property: 'og:type',
          content: 'website',
        },
        {
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          name: 'twitter:title',
          content: t('app.title'),
        },
        {
          name: 'twitter:description',
          content: t('app.description'),
        },
      ],
      links: [
        {
          rel: 'icon',
          type: 'image/png',
          href: '/favicon-96x96.png',
          sizes: '96x96',
        },
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/favicon.svg',
        },
        {
          rel: 'shortcut icon',
          href: '/favicon.ico',
        },
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/apple-touch-icon.png',
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400..800;1,400..800&family=Lora:ital,wght@0,400..700;1,400..700&family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap',
        },
      ],
    };
  },
});
