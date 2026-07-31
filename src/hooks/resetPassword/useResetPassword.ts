import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import { resetPassword } from "@/api/services/resetPassword/resetPasswordApi";

const { RESET_PASSWORD_SUCCESS } = SUCCESS_MESSAGES;
const { RESET_PASSWORD_FAILURE } = ERROR_MESSAGES;

export const useResetPassword = () =>
  useMutation({
    mutationFn: resetPassword,

    onSuccess: () => {
      toast.success(RESET_PASSWORD_SUCCESS);
    },

    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : RESET_PASSWORD_FAILURE;
      toast.error(message);
    },
  });
