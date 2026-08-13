export const buildModulePermission = (
  module: string,
  action: string,
): string => `${module}.${action}`;

export const buildViewPermission = (module: string): string =>
  buildModulePermission(module, "view");

export const checkPermission = (
  permissions: readonly string[] | undefined,
  permission: string,
): boolean => permissions?.includes(permission) ?? false;

export const checkAnyPermission = (
  permissions: readonly string[] | undefined,
  requiredPermissions: readonly string[],
): boolean =>
  requiredPermissions.some((permission) =>
    checkPermission(permissions, permission),
  );

export const checkAllPermissions = (
  permissions: readonly string[] | undefined,
  requiredPermissions: readonly string[],
): boolean =>
  requiredPermissions.every((permission) =>
    checkPermission(permissions, permission),
  );

export const canViewModule = (
  permissions: readonly string[] | undefined,
  module: string,
): boolean => checkPermission(permissions, buildViewPermission(module));
