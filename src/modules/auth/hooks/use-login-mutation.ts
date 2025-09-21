import { useMutation } from '@tanstack/react-query'

import type { EmailPasswordLogInMutationVariables } from '@/types/__generated__/graphql'
import { api } from '@/lib/graphql'

export default function useLoginMutation() {
  return useMutation({
    mutationFn(data: EmailPasswordLogInMutationVariables['data']) {
      return api.EmailPasswordLogIn({ data })
    },
  })
}
