import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "@/api/services/login/loginApi";
import { setAuthData } from "@/appSingleton/authSingleton";
import { toast } from "react-toastify";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import { getUserById } from "@/api/services/users/userApi";

const { LOGIN_FAILURE } = ERROR_MESSAGES;
const { LOGIN_SUCCESS } = SUCCESS_MESSAGES;

export const useLogin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: login,

    onSuccess: async (response) => {
      const { token, id } = response.responseData;
      setAuthData({ token, id });
      await queryClient.prefetchQuery({
        queryKey: ["currentUser", id],
        queryFn: () => getUserById(id),
      });
      toast.success(LOGIN_SUCCESS);
    },

    onError: (error: unknown) => {
      const message = error instanceof Error ? error.message : LOGIN_FAILURE;
      toast.error(message);
    },
  });
};
