import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { deleteUser } from "@/api/services/users/userApi";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";

const { DELETE_USER_SUCCESS } = SUCCESS_MESSAGES;
const { DELETE_USER_FAILURE } = ERROR_MESSAGES;

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      toast.success(DELETE_USER_SUCCESS);
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : DELETE_USER_FAILURE;

      toast.error(message);
    },
  });
};
