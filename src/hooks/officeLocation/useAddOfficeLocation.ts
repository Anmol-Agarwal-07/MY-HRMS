import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { addOfficeLocation } from "@/api/services/officeLocations/officeLocationApis";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type { OfficeLocationPayload } from "@/types/officeLocations";

const { ADD_OFFICE_LOCATION_SUCCESS } = SUCCESS_MESSAGES;
const { ADD_OFFICE_LOCATION_FAILURE } = ERROR_MESSAGES;

export const useAddOfficeLocation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: OfficeLocationPayload) => addOfficeLocation(payload),
    onSuccess: () => {
      toast.success(ADD_OFFICE_LOCATION_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["officeLocations"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : ADD_OFFICE_LOCATION_FAILURE;

      toast.error(message);
    },
  });
};
