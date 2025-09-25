import { queryOptions, useQuery } from '@tanstack/react-query'

import { api } from '@/lib/graphql'
import { UserTypeEnum } from '@/types/__generated__/graphql'

export const currentUserQueryOptions = queryOptions({
  queryKey: ['current-user'],
  queryFn() {
    return api.Me({ filter: { type: UserTypeEnum.Admin } })
  },
})

export default function useCurrentUserQuery() {
  return useQuery(currentUserQueryOptions)
}
