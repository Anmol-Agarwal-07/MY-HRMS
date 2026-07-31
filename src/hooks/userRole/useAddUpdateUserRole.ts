import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ERROR_MESSAGES } from "@/constants";
import type { UserRolePayload } from "@/types/userRole";
import { addUpdateUserRole } from "@/api/services/userRoles/userRolesApi";

const { ADD_UPDATE_USER_ROLE_FAILURE } = ERROR_MESSAGES;

export const useAddUpdateUserRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UserRolePayload) => addUpdateUserRole(payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["currentUserRole", variables.userId],
      });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : ADD_UPDATE_USER_ROLE_FAILURE;
      toast.error(message);
    },
  });
};
