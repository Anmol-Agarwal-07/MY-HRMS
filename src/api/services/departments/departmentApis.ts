import { DEPARTMENT_ENDPOINTS } from "@/api/endpoints";
import axiosClient from "@/api/axiosClient";
import type {
  FetchParams,
  FetchResult,
} from "@/components/dataTable/usePaginatedData";
import type { Department, DepartmentPayload } from "@/types/departments";
import type { ApiResponse, PaginatedResponse } from "@/types/response";

const {
  GET_ALL_DEPARTMENTS,
  ADD_DEPARTMENT,
  UPDATE_DEPARTMENT,
  DELETE_DEPARTMENT_BY_ID,
  GET_DEPARTMENT_BY_ID,
} = DEPARTMENT_ENDPOINTS;

export const getDepartmentById = async (id: string) => {
  const response = await axiosClient.get(GET_DEPARTMENT_BY_ID(id));
  return response.data.responseData;
};

export const getAllDepartments = async ({
  page,
  rowsPerPage,
  orderBy,
  order,
  query,
}: FetchParams): Promise<FetchResult<Department>> => {
  const { data } = await axiosClient.get<
    ApiResponse<PaginatedResponse<Department>>
  >(GET_ALL_DEPARTMENTS, {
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

export const addDepartment = async (payload: DepartmentPayload) => {
  const { data } = await axiosClient.post(ADD_DEPARTMENT, payload);
  return data;
};

export const updateDepartment = async (payload: DepartmentPayload) => {
  const { data } = await axiosClient.put(UPDATE_DEPARTMENT, payload);
  return data;
};

export const deleteDepartment = async (id: string | number) => {
  const { data } = await axiosClient.delete(DELETE_DEPARTMENT_BY_ID(id));
  return data;
};
