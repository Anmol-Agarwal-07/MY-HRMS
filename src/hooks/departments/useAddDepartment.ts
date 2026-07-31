import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { addDepartment } from "@/api/services/departments/departmentApis";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type { DepartmentPayload } from "@/types/departments";

const { ADD_DEPARTMENT_SUCCESS } = SUCCESS_MESSAGES;
const { ADD_DEPARTMENT_FAILURE } = ERROR_MESSAGES;

export const useAddDepartment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: DepartmentPayload) => addDepartment(payload),
    onSuccess: () => {
      toast.success(ADD_DEPARTMENT_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["departments"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : ADD_DEPARTMENT_FAILURE;

      toast.error(message);
    },
  });
};
