import type { QueryClient } from '@tanstack/react-query';

import type usePermissions from '@/hooks/permissions/use-permissions';
import type { AuthContext } from '@/providers/auth-provider';
import type { themes } from '@/providers/theme-provider';

export type RouterContext = {
  queryClient: QueryClient;
  auth: AuthContext;
  permissions: ReturnType<typeof usePermissions>;
};

export type Theme = (typeof themes)[number];

export type InferQueryData<
  T,
  K extends keyof T,
  U extends keyof NonNullable<T[K]>,
> =
  NonNullable<NonNullable<T[K]>[U]> extends Array<infer D>
    ? NonNullable<D>
    : never;
