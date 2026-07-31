import { getRolePermissions } from "@/api/services/rolePermissions/rolePermissionApis";
import type { Role } from "@/types/roles";
import { useQuery } from "@tanstack/react-query";

export const useGetRolePermissions = (roles: Role[] = [], enabled = true) => {
  return useQuery({
    queryKey: ["role-permissions", roles.map((r) => r.id)],
    queryFn: async () =>
      Promise.all(
        roles.map(async (role) => ({
          roleId: role.id,
          roleName: role.name,
          permissions: await getRolePermissions(role.id),
        })),
      ),
    enabled: enabled && roles.length > 0,
    staleTime: 5 * 60 * 1000,
  });
};
