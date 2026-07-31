import { DESIGNATION_ENDPOINTS } from "@/api/endpoints";
import axiosClient from "@/api/axiosClient";
import type {
  FetchParams,
  FetchResult,
} from "@/components/dataTable/usePaginatedData";
import type { Designation, DesignationPayload } from "@/types/designation";
import type { PaginatedResponse, ApiResponse } from "@/types/response";

const {
  GET_ALL_DESIGNATIONS,
  GET_DESIGNATION_BY_ID,
  UPDATE_DESIGNATION,
  DELETE_DESIGNATION_BY_ID,
  ADD_DESIGNATION,
} = DESIGNATION_ENDPOINTS;

export const getDesignationById = async (id: string) => {
  const response = await axiosClient.get(GET_DESIGNATION_BY_ID(id));
  return response.data.responseData;
};

export const getAllDesignations = async ({
  page,
  rowsPerPage,
  orderBy,
  order,
  query,
}: FetchParams): Promise<FetchResult<Designation>> => {
  const { data } = await axiosClient.get<
    ApiResponse<PaginatedResponse<Designation>>
  >(GET_ALL_DESIGNATIONS, {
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

export const addDesignation = async (payload: DesignationPayload) => {
  const { data } = await axiosClient.post(ADD_DESIGNATION, payload);
  return data;
};

export const updateDesignation = async (payload: DesignationPayload) => {
  const { data } = await axiosClient.put(UPDATE_DESIGNATION, payload);
  return data;
};

export const deleteDesignation = async (id: string | number) => {
  const { data } = await axiosClient.delete(DELETE_DESIGNATION_BY_ID(id));
  return data;
};
