import { useMutation, useQueryClient } from "@tanstack/react-query";

import { bulkAddUpdateRolePermissions } from "@/api/services/rolePermissions/rolePermissionApis";
import type { RolePermissionPayload } from "@/types/rolePermissions";

export const useBulkSaveRolePermissions = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: RolePermissionPayload[]) =>
      bulkAddUpdateRolePermissions(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["role-permissions"],
      });
    },
  });
};
