import type { ParsedLocation } from '@tanstack/react-router'

import { redirect } from '@tanstack/react-router'

import type { RouterContext } from '@/types'

export type RouteType = 'public' | 'private'

export interface RouteConfig {
  type: RouteType
  redirectTo?: string
}

export interface RouteGuardOptions {
  redirectTo?: string
}

interface BeforeLoadContext {
  context: RouterContext
  location: ParsedLocation
}

export function createRouteGuard(config: RouteConfig) {
  return ({ context, location }: BeforeLoadContext) => {
    const { auth } = context
    const { type, redirectTo } = config

    if (type === 'private') {
      if (auth.status === 'unauthenticated') {
        throw redirect({
          to: redirectTo ?? '/login',
          ...(location.href !== '/' && {
            search: {
              redirectTo: location.href,
            },
          }),
        })
      }
    }

    if (type === 'public') {
      if (auth.status === 'authenticated') {
        throw redirect({
          to: redirectTo ?? '/',
        })
      }
    }
  }
}

export const requireAuth = (options: RouteGuardOptions = {}) =>
  createRouteGuard({ type: 'private', ...options })

export const requireGuest = (options: RouteGuardOptions = {}) =>
  createRouteGuard({ type: 'public', ...options })
