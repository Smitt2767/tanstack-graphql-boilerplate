import type { QueryClient } from '@tanstack/react-query';

import type usePermissions from '@/hooks/permissions/use-permissions';
import type { AuthContext } from '@/providers/auth-provider';

export type RouterContext = {
  queryClient: QueryClient;
  auth: AuthContext;
  permissions: ReturnType<typeof usePermissions>;
};
