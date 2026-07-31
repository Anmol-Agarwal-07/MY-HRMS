import { useQuery } from "@tanstack/react-query";
import { getDocumentTypes } from "@/api/services/employees/employeeApi";

export const useGetDocumentTypes = () => {
  return useQuery({
    queryKey: ["documentTypes"],
    queryFn: getDocumentTypes,
    staleTime: Infinity,
  });
};
