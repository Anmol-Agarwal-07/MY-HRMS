import { OFFICE_LOCATION_ENDPOINTS } from "@/api/endpoints";
import axiosClient from "@/api/axiosClient";
import type {
  FetchParams,
  FetchResult,
} from "@/components/dataTable/usePaginatedData";
import type {
  OfficeLocation,
  OfficeLocationPayload,
} from "@/types/officeLocations";
import type { ApiResponse, PaginatedResponse } from "@/types/response";

const {
  ADD_OFFICE_LOCATION,
  GET_ALL_OFFICE_LOCATIONS,
  GET_OFFICE_LOCATION_BY_ID,
  UPDATE_OFFICE_LOCATION_BY_ID,
  DELETE_OFFICE_LOCATION_BY_ID,
} = OFFICE_LOCATION_ENDPOINTS;

export const getOfficeLocationById = async (id: string) => {
  const response = await axiosClient.get(GET_OFFICE_LOCATION_BY_ID(id));
  return response.data.responseData;
};

export const getAllOfficeLocations = async ({
  page,
  rowsPerPage,
  orderBy,
  order,
  query,
}: FetchParams): Promise<FetchResult<OfficeLocation>> => {
  const { data } = await axiosClient.get<
    ApiResponse<PaginatedResponse<OfficeLocation>>
  >(GET_ALL_OFFICE_LOCATIONS, {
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

export const addOfficeLocation = async (payload: OfficeLocationPayload) => {
  const { data } = await axiosClient.post(ADD_OFFICE_LOCATION, payload);
  return data;
};

export const updateOfficeLocation = async (payload: OfficeLocationPayload) => {
  const { data } = await axiosClient.put(UPDATE_OFFICE_LOCATION_BY_ID, payload);
  return data;
};

export const deleteOfficeLocation = async (id: string | number) => {
  const { data } = await axiosClient.delete(DELETE_OFFICE_LOCATION_BY_ID(id));
  return data;
};
