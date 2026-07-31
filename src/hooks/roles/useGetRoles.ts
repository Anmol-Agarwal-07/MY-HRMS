import { useQuery } from "@tanstack/react-query";
import { getAllRoles } from "@/api/services/roles/rolesApi";
import type { Role } from "@/types/roles";

export const useGetRoles = () => {
  return useQuery<Role[]>({
    queryKey: ["roles", "dropdown"],
    queryFn: async () => {
      const res = await getAllRoles({
        page: 0,
        rowsPerPage: 1000,
        orderBy: "name",
        order: "asc",
      });

      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });
};
