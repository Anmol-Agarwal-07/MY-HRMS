import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { deleteEmployeeDocument } from "@/api/services/employees/employeeApi";

import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";

const { DELETE_EMPLOYEE_DOCUMENT_SUCCESS } = SUCCESS_MESSAGES;
const { DELETE_EMPLOYEE_DOCUMENT_FAILURE } = ERROR_MESSAGES;

export const useDeleteEmployeeDocument = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ documentId }: { documentId: number; employeeId: number }) =>
      deleteEmployeeDocument(documentId),

    onSuccess: (_, variables) => {
      toast.success(DELETE_EMPLOYEE_DOCUMENT_SUCCESS);

      queryClient.invalidateQueries({
        queryKey: ["employeeDocuments", variables.employeeId],
      });
    },

    onError: (error: unknown) => {
      const message =
        error instanceof Error
          ? error.message
          : DELETE_EMPLOYEE_DOCUMENT_FAILURE;

      toast.error(message);
    },
  });
};
