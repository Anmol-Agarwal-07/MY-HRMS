import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { updateEmployee } from "@/api/services/employees/employeeApi";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type { EmployeePayload, Employee } from "@/types/employees";

const { UPDATE_EMPLOYEE_SUCCESS } = SUCCESS_MESSAGES;
const { UPDATE_EMPLOYEE_FAILURE } = ERROR_MESSAGES;

export const useUpdateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: EmployeePayload) => updateEmployee(payload),
    onSuccess: (updatedEmployee: Employee) => {
      toast.success(UPDATE_EMPLOYEE_SUCCESS);
      queryClient.setQueryData(
        ["currentEmployee", updatedEmployee.id],
        updatedEmployee,
      );
      queryClient.invalidateQueries({
        queryKey: ["employees"],
      });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : UPDATE_EMPLOYEE_FAILURE;
      toast.error(message);
    },
  });
};
