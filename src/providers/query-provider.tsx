import type { GraphQLError } from 'node_modules/graphql-request/build/legacy/helpers/types';
import type { ReactElement } from 'react';

import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { toast } from 'sonner';

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      errorResponse: any,
      query,
    ) => {
      const showErrorToast = query.meta?.showErrorToast ?? true;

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
