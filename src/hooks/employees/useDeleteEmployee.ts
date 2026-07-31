import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { deleteEmployee } from "@/api/services/employees/employeeApi";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";

const { DELETE_EMPLOYEE_SUCCESS } = SUCCESS_MESSAGES;
const { DELETE_EMPLOYEE_FAILURE } = ERROR_MESSAGES;

export const useDeleteEmployee = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteEmployee,
    onSuccess: () => {
      toast.success(DELETE_EMPLOYEE_SUCCESS);
      queryClient.invalidateQueries({
        queryKey: ["employees"],
      });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : DELETE_EMPLOYEE_FAILURE;

      toast.error(message);
    },
  });
};
