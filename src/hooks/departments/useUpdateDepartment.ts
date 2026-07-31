import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { updateDepartment } from "@/api/services/departments/departmentApis";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type { DepartmentPayload } from "@/types/departments";

const { UPDATE_DEPARTMENT_SUCCESS } = SUCCESS_MESSAGES;
const { UPDATE_DEPARTMENT_FAILURE } = ERROR_MESSAGES;

export const useUpdateDepartment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: DepartmentPayload) => updateDepartment(payload),
    onSuccess: () => {
      toast.success(UPDATE_DEPARTMENT_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["departments"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : UPDATE_DEPARTMENT_FAILURE;
      toast.error(message);
    },
  });
};
