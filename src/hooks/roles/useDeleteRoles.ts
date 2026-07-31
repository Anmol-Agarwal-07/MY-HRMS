import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { deleteRole } from "@/api/services/roles/rolesApi";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";

const { DELETE_ROLE_SUCCESS } = SUCCESS_MESSAGES;
const { DELETE_ROLE_FAILURE } = ERROR_MESSAGES;

export const useDeleteRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteRole,

    onSuccess: () => {
      toast.success(DELETE_ROLE_SUCCESS);
      queryClient.invalidateQueries({
        queryKey: ["roles"],
      });
    },

    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : DELETE_ROLE_FAILURE;

      toast.error(message);
    },
  });
};
