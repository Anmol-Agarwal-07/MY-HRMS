export interface Permission {
  id: string;
  key: string;
  module: string;
  permission: string;
}

export interface RolePermission {
  roleId: string;
  permissions: string[];
}

export interface RolePermissionPayload {
  roleId: string;
  permissions: string[];
}
