import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/graphql';

import { authQueryKeys } from '../lib/query-keys';

export const currentUserQueryOptions = queryOptions({
  queryKey: authQueryKeys.currentUser(),
  queryFn() {
    return api.Me();
  },
});

export default function useCurrentUserQuery() {
  return useQuery(currentUserQueryOptions);
}
