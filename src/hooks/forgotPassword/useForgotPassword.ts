import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ERROR_MESSAGES } from "@/constants";
import { forgotPassword } from "@/api/services/forgotPassword/forgotPasswordApi";

const { FORGOT_PASSWORD_FAILURE } = ERROR_MESSAGES;

export const useForgotPassword = () =>
  useMutation({
    mutationFn: forgotPassword,

    onSuccess: (_, email) => {
      toast.success(`Password reset link sent to ${email}`);
    },

    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : FORGOT_PASSWORD_FAILURE;
      toast.error(message);
    },
  });
