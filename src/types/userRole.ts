export interface Role {
  roleId: number | string;
  roleName: string;
}

export interface UserRole {
  userId: string | number;
  roles: Role[];
}

export interface UserRolePayload {
  userId: string | number;
  roleIds: Array<string | number>;
}

export interface UserRoleDeletePayload {
  userId: number | string;
  roleId: number | string;
}
