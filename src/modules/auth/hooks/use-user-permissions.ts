import { queryOptions, useQuery } from '@tanstack/react-query'

import { api } from '@/lib/graphql'
import { UserTypeEnum } from '@/types/__generated__/graphql'

export const userPermissionsQueryOptions = queryOptions({
  queryKey: ['user-permissions'],
  queryFn() {
    return api.RolePermissions({ filter: { type: UserTypeEnum.Admin } })
  },
})

export default function useUserPermissions() {
  return useQuery(userPermissionsQueryOptions)
}
