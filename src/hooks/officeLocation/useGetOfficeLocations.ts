import { useQuery } from "@tanstack/react-query";
import { getAllOfficeLocations } from "@/api/services/officeLocations/officeLocationApis";
import type { OfficeLocation } from "@/types/officeLocations";

export const useGetOfficeLocations = () => {
  return useQuery<OfficeLocation[]>({
    queryKey: ["officeLocations", "dropdown"],
    queryFn: async () => {
      const res = await getAllOfficeLocations({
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
