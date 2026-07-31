import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import {
  addEmployeeIdentityBank,
  updateEmployeeIdentityBank,
} from "@/api/services/employees/employeeApi";

import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";

import type { EmployeeIdentityBankPayload } from "@/types/employees";

const {
  ADD_EMPLOYEE_IDENTITY_BANK_SUCCESS,
  UPDATE_EMPLOYEE_IDENTITY_BANK_SUCCESS,
} = SUCCESS_MESSAGES;

const {
  ADD_EMPLOYEE_IDENTITY_BANK_FAILURE,
  UPDATE_EMPLOYEE_IDENTITY_BANK_FAILURE,
} = ERROR_MESSAGES;

export const useSaveEmployeeIdentityBank = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: EmployeeIdentityBankPayload) => {
      if (payload.id) {
        return updateEmployeeIdentityBank(payload);
      }
      return addEmployeeIdentityBank(payload);
    },
    onSuccess: (_, variables) => {
      toast.success(
        variables.id
          ? UPDATE_EMPLOYEE_IDENTITY_BANK_SUCCESS
          : ADD_EMPLOYEE_IDENTITY_BANK_SUCCESS,
      );
      queryClient.invalidateQueries({
        queryKey: ["employeeIdentityBank", variables.employeeId],
      });
      queryClient.invalidateQueries({
        queryKey: ["employees"],
      });
    },

    onError: (error: unknown, variables) => {
      const message =
        error instanceof Error
          ? error.message
          : variables.id
            ? UPDATE_EMPLOYEE_IDENTITY_BANK_FAILURE
            : ADD_EMPLOYEE_IDENTITY_BANK_FAILURE;

      toast.error(message);
    },
  });
};
