import { useQuery } from "@tanstack/react-query";
import { getEmployeeEmergencyContacts } from "@/api/services/employees/employeeApi";

export const useGetEmployeeEmergencyContacts = (id?: number) => {
  return useQuery({
    queryKey: ["employeeEmergency", id],
    queryFn: () => getEmployeeEmergencyContacts(String(id)),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};
