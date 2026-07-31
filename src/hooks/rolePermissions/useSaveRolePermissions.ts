import { useMutation, useQueryClient } from "@tanstack/react-query";

import { addOrUpdateRolePermissions } from "@/api/services/rolePermissions/rolePermissionApis";
import type { RolePermissionPayload } from "@/types/rolePermissions";

export const useSaveRolePermissions = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: RolePermissionPayload) =>
      addOrUpdateRolePermissions(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["role-permissions"],
      });
    },
  });
};
