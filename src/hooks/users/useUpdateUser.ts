import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { updateUser } from "@/api/services/users/userApi";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type { UserPayload } from "@/types/users";

const { UPDATE_USER_SUCCESS } = SUCCESS_MESSAGES;
const { UPDATE_USER_FAILURE } = ERROR_MESSAGES;

export const useUpdateUser = () => {
  return useMutation({
    mutationFn: (payload: UserPayload) => updateUser(payload),
    onSuccess: () => {
      toast.success(UPDATE_USER_SUCCESS);
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : UPDATE_USER_FAILURE;
      toast.error(message);
    },
  });
};
