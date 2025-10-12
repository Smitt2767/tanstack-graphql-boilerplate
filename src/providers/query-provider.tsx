import type { GraphQLError } from 'node_modules/graphql-request/build/legacy/helpers/types';
import type { ReactElement } from 'react';

import {
  MutationCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { toast } from 'sonner';

export const queryClient = new QueryClient({
  mutationCache: new MutationCache({
    onSuccess: (
      data: unknown,
      _variables: unknown,
      _context: unknown,
      mutation,
    ) => {
      const showSuccessToast = mutation.meta?.showSuccessToast ?? true;

      if (showSuccessToast && typeof data === 'object' && data !== null) {
        const responseObj = data as Record<string, { message?: string }>;
        const firstKey = Object.keys(responseObj)[0];
        if (firstKey && responseObj[firstKey]?.message) {
          toast.success(responseObj[firstKey].message);
        }
      }
    },
    onError: (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      errorResponse: any,
      _variables: unknown,
      _context: unknown,
      mutation,
    ) => {
      const showErrorToast = mutation.meta?.showErrorToast ?? true;

      if (showErrorToast) {
        if ('response' in errorResponse) {
          const error = errorResponse.response.errors?.[0] as GraphQLError;

          if (error) {
            toast.error(error.message);
          } else {
            toast.error(errorResponse.message);
          }
        } else if (errorResponse instanceof Error) {
          toast.error(errorResponse.message);
        }
      }
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 1000, // 1s,
    },
  },
});

export default function QueryProvider({
  children,
}: {
  children: ReactElement;
}) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
