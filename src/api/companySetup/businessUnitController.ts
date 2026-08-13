import { COMPANY_SETUP_ENDPOINTS } from "@/api/endpoints";
import axiosClient from "@/api/axiosClient";
import type {
  FetchParams,
  FetchResult,
} from "@/components/dataTable/usePaginatedData";
import type {
  AddBusinessUnitPayload,
  BusinessUnit,
  BusinessUnitPayload,
} from "@/types/companySetup/businessUnit";
import type { ApiResponse, PaginatedResponse } from "@/types/response";

const {
  ADD_BUSINESS_UNIT,
  UPDATE_BUSINESS_UNIT,
  GET_ALL_BUSINESS_UNITS,
  GET_BUSINESS_UNIT_BY_ID,
  DELETE_BUSINESS_UNIT_BY_ID,
} = COMPANY_SETUP_ENDPOINTS;

export const getBusinessUnitById = async (id: string): Promise<BusinessUnit> => {
  const { data } = await axiosClient.get(GET_BUSINESS_UNIT_BY_ID(id));
  return data.responseData;
};

export const getAllBusinessUnits = async ({
  page,
  rowsPerPage,
  orderBy,
  order,
  query,
}: FetchParams): Promise<FetchResult<BusinessUnit>> => {
  const { data } = await axiosClient.get<
    ApiResponse<PaginatedResponse<BusinessUnit>>
  >(GET_ALL_BUSINESS_UNITS, {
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

export const addBusinessUnit = async (payload: AddBusinessUnitPayload) => {
  const { data } = await axiosClient.post(ADD_BUSINESS_UNIT, payload);
  return data;
};

export const updateBusinessUnit = async (payload: BusinessUnitPayload) => {
  const { data } = await axiosClient.put(UPDATE_BUSINESS_UNIT, payload);
  return data;
};

export const deleteBusinessUnit = async (id: string | number) => {
  const { data } = await axiosClient.delete(DELETE_BUSINESS_UNIT_BY_ID(id));
  return data;
};