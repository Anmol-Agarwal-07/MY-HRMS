import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import { updateRole } from "@/api/services/roles/rolesApi";

const { UPDATE_ROLE_SUCCESS } = SUCCESS_MESSAGES;
const { UPDATE_ROLE_FAILURE } = ERROR_MESSAGES;

export const useUpdateRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateRole,

    onSuccess: () => {
      toast.success(UPDATE_ROLE_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["roles"] });
    },

    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : UPDATE_ROLE_FAILURE;
      toast.error(message);
    },
  });
};
