import type { ReactNode } from "react";
import { usePermissions } from "./usePermissions";

interface PermissionProps {
  permission?: string;
  anyOf?: readonly string[];
  allOf?: readonly string[];
  children: ReactNode;
}

const Permission = ({
  permission,
  anyOf,
  allOf,
  children,
}: PermissionProps) => {
  const { hasPermission, hasAnyPermission, hasAllPermissions } =
    usePermissions();

  const isAllowed = permission
    ? hasPermission(permission)
    : anyOf?.length
      ? hasAnyPermission(anyOf)
      : allOf?.length
        ? hasAllPermissions(allOf)
        : true;

  if (!isAllowed) {
    return null;
  }

  return children;
};

export default Permission;
