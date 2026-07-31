import { useQuery } from "@tanstack/react-query";
import { getEmployeeIdentityBank } from "@/api/services/employees/employeeApi";

export const useGetEmployeeIdentityBank = (id?: number) => {
  return useQuery({
    queryKey: ["employeeIdentityBank", id],
    queryFn: () => getEmployeeIdentityBank(String(id)),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};
