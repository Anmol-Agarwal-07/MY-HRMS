import { useQuery } from "@tanstack/react-query";
import { getEmployeeDocuments } from "@/api/services/employees/employeeApi";

export const useGetEmployeeDocuments = (employeeId?: number) => {
  return useQuery({
    queryKey: ["employeeDocuments", employeeId],
    queryFn: () => getEmployeeDocuments(String(employeeId)),
    enabled: !!employeeId,
    staleTime: 5 * 60 * 1000,
  });
};
