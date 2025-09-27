import type { QueryClient } from '@tanstack/react-query';

import type { AuthContext } from '@/providers/auth-provider';

export type RouterContext = {
  queryClient: QueryClient;
  auth: AuthContext;
};
