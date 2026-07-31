import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import { changePassword } from "@/api/services/changePassword/changePasswordApi";

const { CHANGE_PASSWORD_SUCCESS } = SUCCESS_MESSAGES;
const { CHANGE_PASSWORD_FAILURE } = ERROR_MESSAGES;

export const useChangePassword = () =>
  useMutation({
    mutationFn: changePassword,

    onSuccess: () => {
      toast.success(CHANGE_PASSWORD_SUCCESS);
    },

    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : CHANGE_PASSWORD_FAILURE;
      toast.error(message);
    },
  });
