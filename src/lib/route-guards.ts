import type { ParsedLocation } from '@tanstack/react-router';

import { redirect } from '@tanstack/react-router';

import type {
  Permission,
  PermissionOptions,
} from '@/hooks/permissions/use-check-permissions';
import type { RouterContext } from '@/types';

export type RouteType = 'public' | 'private';

export interface RouteConfig {
  type: RouteType;
  redirectTo?: string;
  permissions?: Permission[];
  permissionOptions?: PermissionOptions;
}

export interface RouteGuardOptions {
  redirectTo?: string;
  permissions?: Permission[];
  permissionOptions?: PermissionOptions;
}

interface BeforeLoadContext {
  context: RouterContext;
  location: ParsedLocation;
}

export function createRouteGuard(config: RouteConfig) {
  return ({ context, location }: BeforeLoadContext) => {
    const { auth, permissions } = context;
    const {
      type,
      redirectTo,
      permissions: requiredPermissions,
      permissionOptions,
    } = config;

    if (type === 'private') {
      if (auth.isUnauthenticated) {
        throw redirect({
          to: redirectTo ?? '/login',
          ...(location.href !== '/' && {
            search: {
              redirectTo: location.href,
            },
          }),
        });
      }

      if (requiredPermissions && requiredPermissions.length > 0) {
        const hasPermission = permissions.check(
          requiredPermissions,
          permissionOptions,
        );
        if (!hasPermission) {
          throw redirect({
            to: '/unauthorized',
          });
        }
      }
    }

    if (type === 'public') {
      if (auth.isAuthenticated) {
        throw redirect({
          to: redirectTo ?? '/',
        });
      }
    }
  };
}

export const requireAuth = (options: RouteGuardOptions = {}) =>
  createRouteGuard({ type: 'private', ...options });

export const requireGuest = (options: RouteGuardOptions = {}) =>
  createRouteGuard({ type: 'public', ...options });
