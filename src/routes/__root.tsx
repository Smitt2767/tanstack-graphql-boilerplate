import type { QueryClient } from '@tanstack/react-query'

import { TanstackDevtools } from '@tanstack/react-devtools'
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { useTranslation } from 'react-i18next'
import { toast, Toaster } from 'sonner'
import { useRegisterSW } from 'virtual:pwa-register/react'

import type { AuthContext } from '@/providers/auth-provider'
import en from '@/locales/en.json'

function RootLayout() {
  const { t: tHook } = useTranslation()
  const { updateServiceWorker } = useRegisterSW({
    onNeedRefresh() {
      toast(tHook('app.serviceWorker.newVersionTitle'), {
        description: tHook('app.serviceWorker.newVersionDescription'),
        action: {
          label: tHook('app.serviceWorker.reloadLabel'),
          onClick: () => {
            updateServiceWorker(true)
          },
        },
        duration: Infinity,
        position: 'top-center',
        id: 'app-new-version-available',
      })
    },
  })

  return (
    <>
      <HeadContent />
      <div className='flex min-h-screen flex-col'>
        <main className='grow p-4'>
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
  )
}

type RouterContext = {
  queryClient: QueryClient
  auth: AuthContext
}

export const Route = createRootRouteWithContext<RouterContext>()({
  async loader(ctx) {
    await ctx.context.auth.initializeAuth()
  },
  component: RootLayout,
  head() {
    return {
      meta: [
        {
          name: 'description',
          content: en.app.description,
        },
        {
          title: en.app.title,
        },
        {
          name: 'apple-mobile-web-app-title',
          content: en.app.shortName,
        },
        {
          property: 'og:title',
          content: en.app.title,
        },
        {
          property: 'og:description',
          content: en.app.description,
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
          content: en.app.title,
        },
        {
          name: 'twitter:description',
          content: en.app.description,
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
    }
  },
})
