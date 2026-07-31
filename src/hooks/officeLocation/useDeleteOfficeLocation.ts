import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { deleteOfficeLocation } from "@/api/services/officeLocations/officeLocationApis";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";

const { DELETE_OFFICE_LOCATION_SUCCESS } = SUCCESS_MESSAGES;
const { DELETE_OFFICE_LOCATION_FAILURE } = ERROR_MESSAGES;

export const useDeleteOfficeLocation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteOfficeLocation,
    onSuccess: () => {
      toast.success(DELETE_OFFICE_LOCATION_SUCCESS);
      queryClient.invalidateQueries({
        queryKey: ["officeLocations"],
      });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : DELETE_OFFICE_LOCATION_FAILURE;

      toast.error(message);
    },
  });
};
