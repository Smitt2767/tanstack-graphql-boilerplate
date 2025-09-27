import { useMemo } from 'react';

import { AdminUserRoleEnum } from '@/types/__generated__/graphql';

import useCheckPermissions from './use-check-permissions';

export default function useUserPermissions() {
  const check = useCheckPermissions();

  return useMemo(
    () => ({
      isAdmin: check([
        { type: 'user', allowedRoles: [AdminUserRoleEnum.Admin] },
      ]),
      isSuperAdmin: check([
        {
          type: 'user',
          allowedRoles: [AdminUserRoleEnum.SuperAdmin],
        },
      ]),
    }),
    [check],
  );
}
