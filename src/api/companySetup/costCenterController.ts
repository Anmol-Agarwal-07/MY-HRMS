import { COMPANY_SETUP_ENDPOINTS } from "@/api/endpoints";
import axiosClient from "@/api/axiosClient";
import type {
  FetchParams,
  FetchResult,
} from "@/components/dataTable/usePaginatedData";
import type {
  AddCostCenterPayload,
  CostCenter,
  CostCenterPayload,
} from "@/types/companySetup/costCenter";
import type { ApiResponse, PaginatedResponse } from "@/types/response";

const {
  ADD_COST_CENTER,
  UPDATE_COST_CENTER,
  GET_ALL_COST_CENTERS,
  GET_COST_CENTER_BY_ID,
  DELETE_COST_CENTER_BY_ID,
} = COMPANY_SETUP_ENDPOINTS;

export const getCostCenterById = async (id: string): Promise<CostCenter> => {
  const { data } = await axiosClient.get(GET_COST_CENTER_BY_ID(id));
  return data.responseData;
};

export const getAllCostCenters = async ({
  page,
  rowsPerPage,
  orderBy,
  order,
  query,
}: FetchParams): Promise<FetchResult<CostCenter>> => {
  const { data } = await axiosClient.get<
    ApiResponse<PaginatedResponse<CostCenter>>
  >(GET_ALL_COST_CENTERS, {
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

export const addCostCenter = async (payload: AddCostCenterPayload) => {
  const { data } = await axiosClient.post(ADD_COST_CENTER, payload);
  return data;
};

export const updateCostCenter = async (payload: CostCenterPayload) => {
  const { data } = await axiosClient.put(UPDATE_COST_CENTER, payload);
  return data;
};

export const deleteCostCenter = async (id: string | number) => {
  const { data } = await axiosClient.delete(DELETE_COST_CENTER_BY_ID(id));
  return data;
};