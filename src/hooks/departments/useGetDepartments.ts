import { useQuery } from "@tanstack/react-query";
import { getAllDepartments } from "@/api/services/departments/departmentApis";
import type { Department } from "@/types/departments";

export const useGetDepartments = () => {
  return useQuery<Department[]>({
    queryKey: ["departments", "dropdown"],
    queryFn: async () => {
      const res = await getAllDepartments({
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
