import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { addEmployeeEmergencyContacts } from "@/api/services/employees/employeeApi";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type { EmployeeEmergencyContactPayload } from "@/types/employees";

const { ADD_EMPLOYEE_EMERGENCY_CONTACTS_SUCCESS } = SUCCESS_MESSAGES;
const { ADD_EMPLOYEE_EMERGENCY_CONTACTS_FAILURE } = ERROR_MESSAGES;

export const useAddEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: EmployeeEmergencyContactPayload) =>
      addEmployeeEmergencyContacts(payload),
    onSuccess: () => {
      toast.success(ADD_EMPLOYEE_EMERGENCY_CONTACTS_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error
          ? error.message
          : ADD_EMPLOYEE_EMERGENCY_CONTACTS_FAILURE;

      toast.error(message);
    },
  });
};
