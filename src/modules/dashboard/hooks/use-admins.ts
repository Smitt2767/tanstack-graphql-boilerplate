import { useQuery } from '@tanstack/react-query';

import { api } from '@/lib/graphql';
import { type AdminsQueryVariables } from '@/types/__generated__/graphql';

export type UseAdminProps = {
  variables: AdminsQueryVariables;
};

export default function useAdmins({ variables }: UseAdminProps) {
  return useQuery({
    queryKey: ['admins', 'list', variables],
    queryFn() {
      return api.Admins(variables);
    },
  });
}
