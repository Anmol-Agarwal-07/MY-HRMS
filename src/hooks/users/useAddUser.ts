import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { addUser } from "@/api/services/users/userApi";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type { UserPayload } from "@/types/users";

const { ADD_USER_SUCCESS } = SUCCESS_MESSAGES;
const { ADD_USER_FAILURE } = ERROR_MESSAGES;

export const useAddUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UserPayload) => addUser(payload),
    onSuccess: () => {
      toast.success(ADD_USER_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error: unknown) => {
      const message = error instanceof Error ? error.message : ADD_USER_FAILURE;

      toast.error(message);
    },
  });
};
