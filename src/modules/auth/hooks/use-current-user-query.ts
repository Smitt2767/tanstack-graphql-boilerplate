import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/graphql';

export const currentUserQueryOptions = queryOptions({
  queryKey: ['current-user'],
  queryFn() {
    return api.Me();
  },
});

export default function useCurrentUserQuery() {
  return useQuery(currentUserQueryOptions);
}
