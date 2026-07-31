import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import { addRole } from "@/api/services/roles/rolesApi";

const { ADD_ROLE_SUCCESS } = SUCCESS_MESSAGES;
const { ADD_ROLE_FAILURE } = ERROR_MESSAGES;

export const useAddRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addRole,

    onSuccess: () => {
      toast.success(ADD_ROLE_SUCCESS);

      // ✅ refresh roles list
      queryClient.invalidateQueries({ queryKey: ["roles"] });
    },

    onError: (error: unknown) => {
      const message = error instanceof Error ? error.message : ADD_ROLE_FAILURE;
      toast.error(message);
    },
  });
};
