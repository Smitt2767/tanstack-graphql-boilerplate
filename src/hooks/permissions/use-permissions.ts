import { useMemo } from 'react';

import useCheckPermissions from './use-check-permissions';
import useUserPermissions from './use-user-permissions';

export default function usePermissions() {
  const check = useCheckPermissions();
  const userPermissions = useUserPermissions();

  return useMemo(
    () => ({ check, user: userPermissions }),
    [check, userPermissions],
  );
}
