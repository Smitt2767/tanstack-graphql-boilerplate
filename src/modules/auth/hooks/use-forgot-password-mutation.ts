import { useMutation } from '@tanstack/react-query';

import type { ForgotPasswordAdminMutationVariables } from '@/types/__generated__/graphql';
import { api } from '@/lib/graphql';

export default function useForgotPasswordMutation() {
  return useMutation({
    mutationFn(data: ForgotPasswordAdminMutationVariables['data']) {
      return api.ForgotPasswordAdmin({
        data: {
          email: data.email,
        },
      });
    },
  });
}
