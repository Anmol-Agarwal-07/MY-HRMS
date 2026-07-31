// Third-party libraries
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

// API
import {
  updateEmployeeDocument,
  uploadEmployeeDocument,
} from "@/api/services/employees/employeeApi";

// Constants
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";

// Types
import type { EmployeeDocumentPayload } from "@/types/employees";

const { ADD_EMPLOYEE_DOCUMENT_SUCCESS, UPDATE_EMPLOYEE_DOCUMENT_SUCCESS } =
  SUCCESS_MESSAGES;
const { ADD_EMPLOYEE_DOCUMENT_FAILURE, UPDATE_EMPLOYEE_DOCUMENT_FAILURE } =
  ERROR_MESSAGES;

const createFormData = (payload: EmployeeDocumentPayload) => {
  const formData = new FormData();
  if (payload.id) {
    formData.append("Id", String(payload.id));
  }
  formData.append("EmployeeId", String(payload.employeeId));
  formData.append("DocumentType", payload.documentType);
  formData.append("DocumentName", payload.documentName);
  formData.append("DocumentNumber", payload.documentNumber);
  if (payload.issuedCountry) {
    formData.append("IssuedCountry", payload.issuedCountry);
  }
  if (payload.issuedDate) {
    formData.append("IssuedDate", payload.issuedDate);
  }
  if (payload.expiryDate) {
    formData.append("ExpiryDate", payload.expiryDate);
  }
  if (payload.file) {
    formData.append("File", payload.file);
  }
  return formData;
};

export const useSaveEmployeeDocument = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: EmployeeDocumentPayload) => {
      const formData = createFormData(payload);
      return payload.id
        ? updateEmployeeDocument(formData)
        : uploadEmployeeDocument(formData);
    },

    onSuccess: (_, variables) => {
      toast.success(
        variables.id
          ? UPDATE_EMPLOYEE_DOCUMENT_SUCCESS
          : ADD_EMPLOYEE_DOCUMENT_SUCCESS,
      );
      queryClient.invalidateQueries({
        queryKey: ["employeeDocuments", variables.employeeId],
      });
    },

    onError: (error: unknown, variables) => {
      const message =
        error instanceof Error
          ? error.message
          : variables.id
            ? UPDATE_EMPLOYEE_DOCUMENT_FAILURE
            : ADD_EMPLOYEE_DOCUMENT_FAILURE;

      toast.error(message);
    },
  });
};
