import { useQuery } from "@tanstack/react-query";
import { getAllDesignations } from "@/api/services/designation/designationApis";
import type { Designation } from "@/types/designation";

export const useGetDesignations = () => {
  return useQuery<Designation[]>({
    queryKey: ["designations", "dropdown"],
    queryFn: async () => {
      const res = await getAllDesignations({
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
