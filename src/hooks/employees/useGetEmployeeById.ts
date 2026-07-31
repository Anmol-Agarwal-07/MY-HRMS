import { useQuery } from "@tanstack/react-query";
import { getEmployeeById } from "@/api/services/employees/employeeApi";

export const useGetEmployeeById = (id?: number) => {
  return useQuery({
    queryKey: ["currentEmployee", id],
    queryFn: () => getEmployeeById(String(id)),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};
