import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import { logout } from "@/api/services/logout/logoutApi";
import { clearAuthCookies } from "@/appSingleton/authSingleton";
import { handleError } from "@/utils/helpers";

const { LOGOUT_FAILURE } = ERROR_MESSAGES;
const { LOGOUT_SUCCESS } = SUCCESS_MESSAGES;

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,

    onSuccess: () => {
      toast.success(LOGOUT_SUCCESS);
      clearAuthCookies();
      queryClient.clear();
    },

    onError: (error: unknown) => {
      handleError(error, LOGOUT_FAILURE);
    },
  });
};
