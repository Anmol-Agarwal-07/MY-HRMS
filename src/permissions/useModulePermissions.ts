import { useMemo } from "react";
import { buildModulePermission } from "./permissionUtils";
import { usePermissions } from "./usePermissions";

export const useModulePermissions = (module: string) => {
  const { hasPermission } = usePermissions();

  return useMemo(
    () => ({
      canView: hasPermission(buildModulePermission(module, "view")),
      canCreate: hasPermission(buildModulePermission(module, "create")),
      canUpdate: hasPermission(buildModulePermission(module, "update")),
      canDelete: hasPermission(buildModulePermission(module, "delete")),
    }),
    [hasPermission, module],
  );
};
