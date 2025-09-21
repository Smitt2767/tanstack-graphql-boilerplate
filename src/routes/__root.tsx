import type { QueryClient } from '@tanstack/react-query'

import { TanstackDevtools } from '@tanstack/react-devtools'
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { toast, Toaster } from 'sonner'
import { useRegisterSW } from 'virtual:pwa-register/react'

import type { AuthContext } from '@/providers/auth-provider'
import { APP_INFO } from '@/constants'

function RootLayout() {
  const { updateServiceWorker } = useRegisterSW({
    onNeedRefresh() {
      toast('New version is available!', {
        description: 'Click Reload to get the latest version.',
        action: {
          label: 'Reload',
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
        <main className='container mx-auto flex grow flex-col p-4'>
          <Outlet />
        </main>
      </div>
      <Toaster />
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
  head() {
    return {
      meta: [
        {
          name: 'description',
          content: APP_INFO.description,
        },
        {
          title: APP_INFO.title,
        },
        {
          name: 'apple-mobile-web-app-title',
          content: APP_INFO.title,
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
  component: RootLayout,
})
