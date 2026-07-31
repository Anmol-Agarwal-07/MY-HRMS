import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { updateDesignation } from "@/api/services/designation/designationApis";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type { DesignationPayload } from "@/types/designation";

const { UPDATE_DESIGNATION_SUCCESS } = SUCCESS_MESSAGES;
const { UPDATE_DESIGNATION_FAILURE } = ERROR_MESSAGES;

export const useUpdateDesignation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: DesignationPayload) => updateDesignation(payload),
    onSuccess: () => {
      toast.success(UPDATE_DESIGNATION_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["designations"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : UPDATE_DESIGNATION_FAILURE;
      toast.error(message);
    },
  });
};
