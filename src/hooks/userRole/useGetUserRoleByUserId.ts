import { useQuery } from "@tanstack/react-query";
import { getUserRoleByUserId } from "@/api/services/userRoles/userRolesApi";

export const useGetUserRoleByUserId = (
  id?: number | string,
  enabled = true,
) => {
  return useQuery({
    queryKey: ["currentUserRole", id],
    queryFn: () => getUserRoleByUserId(String(id)),
    enabled: enabled && !!id,
    staleTime: 5 * 60 * 1000,
  });
};
