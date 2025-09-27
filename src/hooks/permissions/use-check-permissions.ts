import { useCallback } from 'react';

import type { AdminUserRoleEnum } from '@/types/__generated__/graphql';
import { useAuth } from '@/providers/auth-provider';

export type Permission = {
  type: 'user';
  allowedRoles: AdminUserRoleEnum[];
};

export type PermissionOptions = {
  requireAll?: boolean;
};

export default function useCheckPermissions() {
  const { user, isLoading } = useAuth();

  const checkPermissions = useCallback(
    (
      permissions: Permission[],
      { requireAll = false }: PermissionOptions = {},
    ) => {
      return permissions[requireAll ? 'every' : 'some'](permission => {
        if (isLoading) return false;

        if (permission.type === 'user') {
          return permission.allowedRoles.some(role =>
            user?.roles?.includes(role),
          );
        }

        return false;
      });
    },
    [isLoading, user?.roles],
  );

  return checkPermissions;
}
