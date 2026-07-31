interface Roles {
  roleId: string;
  roleName: string;
}

export interface User {
  id?: string | number;
  firstName: string;
  lastName: string;
  phoneNumber: string | number;
  email: string;
  address: string;
  roles: Roles[];
  permissions?: string[];
  employeeId?: string | null;
  employeeCode?: string | null;
  employeeName?: string | null;
  isActive: boolean;
}

export interface UserPayload {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address: string;
}
