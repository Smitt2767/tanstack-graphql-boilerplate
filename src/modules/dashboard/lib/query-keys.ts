import type { AdminsQueryVariables } from '@/types/__generated__/graphql';

export const adminQueryKeys = {
  all: () => ['admins'],
  allList: () => [...adminQueryKeys.all(), 'list'],
  list: (variables: AdminsQueryVariables) => [
    ...adminQueryKeys.allList(),
    variables,
  ],
};
