import { COMPANY_SETUP_ENDPOINTS } from "@/api/endpoints";
import axiosClient from "@/api/axiosClient";
import type {
  FetchParams,
  FetchResult,
} from "@/components/dataTable/usePaginatedData";
import type {
  AddCompanyProfilePayload,
  CompanyProfile,
  CompanyProfilePayload,
} from "@/types/companySetup/companyProfile";
import type { ApiResponse, PaginatedResponse } from "@/types/response";

const {
  ADD_COMPANY_PROFILE,
  UPDATE_COMPANY_PROFILE,
  GET_ALL_COMPANY_PROFILES,
  GET_COMPANY_PROFILE_BY_ID,
} = COMPANY_SETUP_ENDPOINTS;

export const getCompanyProfileById = async (
  id: string,
): Promise<CompanyProfile> => {
  const { data } = await axiosClient.get(GET_COMPANY_PROFILE_BY_ID(id));
  return data.responseData;
};

export const getAllCompanyProfiles = async ({
  page,
  rowsPerPage,
  orderBy,
  order,
  query,
}: FetchParams): Promise<FetchResult<CompanyProfile>> => {
  const { data } = await axiosClient.get<
    ApiResponse<PaginatedResponse<CompanyProfile>>
  >(GET_ALL_COMPANY_PROFILES, {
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

export const addCompanyProfile = async (payload: AddCompanyProfilePayload) => {
  const { data } = await axiosClient.post(ADD_COMPANY_PROFILE, payload);
  return data;
};

export const updateCompanyProfile = async (payload: CompanyProfilePayload) => {
  const { data } = await axiosClient.put(UPDATE_COMPANY_PROFILE, payload);
  return data;
};