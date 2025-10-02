import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/graphql';
import { type AdminsQueryVariables } from '@/types/__generated__/graphql';
import type { DashboardSearchParams } from '../schema';

import { adminQueryKeys } from '../lib/query-keys';

export type UseAdminProps = {
  search: DashboardSearchParams;
};

export const adminListQueryOptions = (variables: AdminsQueryVariables) =>
  queryOptions({
    queryKey: adminQueryKeys.list(variables),
    queryFn() {
      return api.Admins(variables);
    },
  });

export const getAdminListQueryVariables = (
  search: DashboardSearchParams,
): AdminsQueryVariables => ({
  filter: {
    skip: (search.page - 1) * search.limit,
    limit: search.limit,
    search: search.search,
    isActive: search.status ? search.status === 'active' : undefined,
  },
  sort: [
    {
      sortBy: search.sortBy,
      sortOn: search.sortOn,
    },
  ],
});

export default function useAdmins({ search }: UseAdminProps) {
  return useQuery(adminListQueryOptions(getAdminListQueryVariables(search)));
}
