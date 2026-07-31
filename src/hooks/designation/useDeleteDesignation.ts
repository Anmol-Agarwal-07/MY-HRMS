import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { deleteDesignation } from "@/api/services/designation/designationApis";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";

const { DELETE_DESIGNATION_SUCCESS } = SUCCESS_MESSAGES;
const { DELETE_DESIGNATION_FAILURE } = ERROR_MESSAGES;

export const useDeleteDesignation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteDesignation,
    onSuccess: () => {
      toast.success(DELETE_DESIGNATION_SUCCESS);
      queryClient.invalidateQueries({
        queryKey: ["designations"],
      });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : DELETE_DESIGNATION_FAILURE;

      toast.error(message);
    },
  });
};
