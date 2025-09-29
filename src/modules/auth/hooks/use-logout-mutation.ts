import { useMutation } from '@tanstack/react-query';

import { api } from '@/lib/graphql';

export default function useLogoutMutation() {
  return useMutation({
    mutationFn() {
      return api.LogoutAdminUser();
    },
    meta: {
      showSuccessToast: false,
      showErrorToast: false,
    },
  });
}
