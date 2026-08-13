import { COMPANY_SETUP_ENDPOINTS } from "@/api/endpoints";
import axiosClient from "@/api/axiosClient";
import type {
  FetchParams,
  FetchResult,
} from "@/components/dataTable/usePaginatedData";
import type {
  AddBranchPayload,
  Branch,
  BranchPayload,
} from "@/types/companySetup/branch";
import type { ApiResponse, PaginatedResponse } from "@/types/response";

const {
  ADD_BRANCH,
  UPDATE_BRANCH,
  GET_ALL_BRANCHES,
  GET_BRANCH_BY_ID,
  DELETE_BRANCH_BY_ID,
} = COMPANY_SETUP_ENDPOINTS;

export const getBranchById = async (id: string): Promise<Branch> => {
  const { data } = await axiosClient.get(GET_BRANCH_BY_ID(id));
  return data.responseData;
};

export const getAllBranches = async ({
  page,
  rowsPerPage,
  orderBy,
  order,
  query,
}: FetchParams): Promise<FetchResult<Branch>> => {
  const { data } = await axiosClient.get<ApiResponse<PaginatedResponse<Branch>>>(
    GET_ALL_BRANCHES,
    {
      params: {
        pageNumber: page + 1,
        pageSize: rowsPerPage,
        search: query,
        sortBy: orderBy,
        sortDirection: order,
      },
    },
  );

  return {
    data: data.responseData.items,
    total: data.responseData.totalCount,
  };
};

export const addBranch = async (payload: AddBranchPayload) => {
  const { data } = await axiosClient.post(ADD_BRANCH, payload);
  return data;
};

export const updateBranch = async (payload: BranchPayload) => {
  const { data } = await axiosClient.put(UPDATE_BRANCH, payload);
  return data;
};

export const deleteBranch = async (id: string | number) => {
  const { data } = await axiosClient.delete(DELETE_BRANCH_BY_ID(id));
  return data;
};