import { useCallback, useMemo } from "react";
import { useCurrentUser } from "@/hooks/users/useCurrentUser";
import {
  buildModulePermission,
  buildViewPermission,
  checkAllPermissions,
  checkAnyPermission,
  checkPermission,
} from "./permissionUtils";

export const usePermissions = () => {
  const { data: user, isLoading, isFetching } = useCurrentUser();

  const permissions = useMemo(
    () => user?.permissions ?? [],
    [user?.permissions],
  );

  const hasPermission = useCallback(
    (permission: string) => checkPermission(permissions, permission),
    [permissions],
  );

  const hasAnyPermission = useCallback(
    (requiredPermissions: readonly string[]) =>
      checkAnyPermission(permissions, requiredPermissions),
    [permissions],
  );

  const hasAllPermissions = useCallback(
    (requiredPermissions: readonly string[]) =>
      checkAllPermissions(permissions, requiredPermissions),
    [permissions],
  );

  const canViewModule = useCallback(
    (module: string) => checkPermission(permissions, buildViewPermission(module)),
    [permissions],
  );

  const getModulePermission = useCallback(
    (module: string, action: string) =>
      buildModulePermission(module, action),
    [],
  );

  return {
    permissions,
    isLoading: isLoading || isFetching,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    canViewModule,
    getModulePermission,
  };
};
