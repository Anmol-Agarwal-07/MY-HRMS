export interface Role {
  id: string;
  name: string;
  normalizedName: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  concurrencyStamp: string | null;
}

export interface RolePayload {
  id?: string;
  name: string;
  description: string;
  isActive: boolean;
}
