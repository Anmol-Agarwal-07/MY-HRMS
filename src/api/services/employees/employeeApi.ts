import { EMPLOYEE_ENDPOINTS } from "@/api/endpoints";
import axiosClient from "@/api/axiosClient";
import type {
  FetchParams,
  FetchResult,
} from "@/components/dataTable/usePaginatedData";
import type {
  Employee,
  EmployeeEmergencyContact,
  EmployeeEmergencyContactPayload,
  EmployeePayload,
} from "@/types/employees";
import type { ApiResponse, PaginatedResponse } from "@/types/response";
import type {
  EmployeeIdentityBank,
  EmployeeIdentityBankPayload,
  EmployeeDocument,
  DocumentType,
} from "@/types/employees";

const {
  GET_ALL_EMPLOYEES,
  ADD_EMPLOYEE,
  UPDATE_EMPLOYEE,
  DELETE_EMPLOYEE,
  GET_EMPLOYEE_BY_ID,
  GET_EMPLOYEE_EMERGENCY_CONTACT_DETAILS,
  ADD_EMPLOYEE_EMERGENCY_CONTACT_DETAILS,
  GET_EMPLOYEE_IDENTITY_BANK_DETAILS,
  ADD_EMPLOYEE_IDENTITY_BANK_DETAILS,
  UPDATE_EMPLOYEE_IDENTITY_BANK_DETAILS,
  GET_EMPLOYEE_DOCUMENTS,
  GET_DOCUMENT_TYPES,
  UPLOAD_DOCUMENT,
  UPDATE_DOCUMENT,
  DELETE_DOCUMENT,
  DOWNLOAD_DOCUMENT,
} = EMPLOYEE_ENDPOINTS;

export const getEmployeeById = async (id: string): Promise<Employee> => {
  const { data } = await axiosClient.get(GET_EMPLOYEE_BY_ID(id));
  return data.responseData;
};

export const getAllEmployees = async ({
  page,
  rowsPerPage,
  orderBy,
  order,
  query,
}: FetchParams): Promise<FetchResult<Employee>> => {
  const { data } = await axiosClient.get<
    ApiResponse<PaginatedResponse<Employee>>
  >(GET_ALL_EMPLOYEES, {
    params: {
      pageNumber: page + 1,
      pageSize: rowsPerPage,
      search: query,
      sortBy: orderBy,
      sortDirection: order,
    },
  });

  return {
    data: data.responseData.items,
    total: data.responseData.totalCount,
  };
};

export const addEmployee = async (payload: EmployeePayload) => {
  const { data } = await axiosClient.post(ADD_EMPLOYEE, payload);
  return data;
};

export const updateEmployee = async (payload: EmployeePayload) => {
  const { data } = await axiosClient.put(UPDATE_EMPLOYEE, payload);
  return data;
};

export const deleteEmployee = async (id: string | number) => {
  const { data } = await axiosClient.delete(DELETE_EMPLOYEE(id));
  return data;
};

export const getEmployeeEmergencyContacts = async (
  id: string,
): Promise<EmployeeEmergencyContact> => {
  const { data } = await axiosClient.get(
    GET_EMPLOYEE_EMERGENCY_CONTACT_DETAILS(id),
  );
  return data.responseData;
};

export const addEmployeeEmergencyContacts = async (
  payload: EmployeeEmergencyContactPayload,
) => {
  const { data } = await axiosClient.post(
    ADD_EMPLOYEE_EMERGENCY_CONTACT_DETAILS,
    payload,
  );
  return data;
};

export const getEmployeeIdentityBank = async (
  id: string,
): Promise<EmployeeIdentityBank> => {
  const { data } = await axiosClient.get(
    GET_EMPLOYEE_IDENTITY_BANK_DETAILS(id),
  );
  return data.responseData;
};

export const addEmployeeIdentityBank = async (
  payload: EmployeeIdentityBankPayload,
) => {
  const { data } = await axiosClient.post(
    ADD_EMPLOYEE_IDENTITY_BANK_DETAILS,
    payload,
  );
  return data;
};

export const updateEmployeeIdentityBank = async (
  payload: EmployeeIdentityBankPayload,
) => {
  const { data } = await axiosClient.put(
    UPDATE_EMPLOYEE_IDENTITY_BANK_DETAILS,
    payload,
  );
  return data;
};

export const getEmployeeDocuments = async (
  employeeId: string,
): Promise<EmployeeDocument[]> => {
  const { data } = await axiosClient.get(GET_EMPLOYEE_DOCUMENTS(employeeId));
  return data.responseData;
};

export const getDocumentTypes = async (): Promise<DocumentType[]> => {
  const { data } = await axiosClient.get(GET_DOCUMENT_TYPES);
  return data.responseData;
};

export const uploadEmployeeDocument = async (formData: FormData) => {
  const { data } = await axiosClient.post(UPLOAD_DOCUMENT, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
};

export const updateEmployeeDocument = async (formData: FormData) => {
  const { data } = await axiosClient.put(UPDATE_DOCUMENT, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
};

export const deleteEmployeeDocument = async (id: number) => {
  const { data } = await axiosClient.delete(DELETE_DOCUMENT(id));
  return data;
};

export const downloadEmployeeDocument = async (id: number) => {
  const response = await axiosClient.get(DOWNLOAD_DOCUMENT(id), {
    responseType: "blob",
  });
  return response.data;
};
