import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { Loader } from "@/components";
import { PATHS } from "@/paths";
import { usePermissions } from "./usePermissions";

interface PermissionGuardProps {
  permission?: string;
  anyOf?: readonly string[];
  allOf?: readonly string[];
  children: ReactNode;
}

const PermissionGuard = ({
  permission,
  anyOf,
  allOf,
  children,
}: PermissionGuardProps) => {
  const { hasPermission, hasAnyPermission, hasAllPermissions, isLoading } =
    usePermissions();

  if (isLoading) {
    return <Loader />;
  }

  const isAllowed = permission
    ? hasPermission(permission)
    : anyOf?.length
      ? hasAnyPermission(anyOf)
      : allOf?.length
        ? hasAllPermissions(allOf)
        : true;

  if (!isAllowed) {
    return <Navigate to={PATHS.FORBIDDEN} replace />;
  }

  return children;
};

export default PermissionGuard;
