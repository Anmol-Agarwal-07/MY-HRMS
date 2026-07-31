import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { deleteDepartment } from "@/api/services/departments/departmentApis";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";

const { DELETE_DEPARTMENT_SUCCESS } = SUCCESS_MESSAGES;
const { DELETE_DEPARTMENT_FAILURE } = ERROR_MESSAGES;

export const useDeleteDepartment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteDepartment,
    onSuccess: () => {
      toast.success(DELETE_DEPARTMENT_SUCCESS);
      queryClient.invalidateQueries({
        queryKey: ["departments"],
      });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : DELETE_DEPARTMENT_FAILURE;

      toast.error(message);
    },
  });
};
