import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { addDesignation } from "@/api/services/designation/designationApis";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type { DesignationPayload } from "@/types/designation";

const { ADD_DESIGNATION_SUCCESS } = SUCCESS_MESSAGES;
const { ADD_DESIGNATION_FAILURE } = ERROR_MESSAGES;

export const useAddDesignation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: DesignationPayload) => addDesignation(payload),
    onSuccess: () => {
      toast.success(ADD_DESIGNATION_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["designations"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : ADD_DESIGNATION_FAILURE;

      toast.error(message);
    },
  });
};
