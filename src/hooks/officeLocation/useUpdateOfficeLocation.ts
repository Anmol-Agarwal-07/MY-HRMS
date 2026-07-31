import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { updateOfficeLocation } from "@/api/services/officeLocations/officeLocationApis";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type { OfficeLocationPayload } from "@/types/officeLocations";

const { UPDATE_OFFICE_LOCATION_SUCCESS } = SUCCESS_MESSAGES;
const { UPDATE_OFFICE_LOCATION_FAILURE } = ERROR_MESSAGES;

export const useUpdateOfficeLocation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: OfficeLocationPayload) =>
      updateOfficeLocation(payload),
    onSuccess: () => {
      toast.success(UPDATE_OFFICE_LOCATION_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["officeLocations"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : UPDATE_OFFICE_LOCATION_FAILURE;
      toast.error(message);
    },
  });
};
