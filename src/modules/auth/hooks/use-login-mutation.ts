import { useMutation } from '@tanstack/react-query';

import type { LoginAdminUserMutationVariables } from '@/types/__generated__/graphql';
import { api } from '@/lib/graphql';

export default function useLoginMutation() {
  return useMutation({
    mutationFn(data: LoginAdminUserMutationVariables['data']) {
      return api.LoginAdminUser({
        data: {
          email: data.email,
          password: data.password,
        },
      });
    },
    meta: {
      showSuccessToast: false,
    },
  });
}
