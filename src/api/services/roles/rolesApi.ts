import { ROLE_ENDPOINTS } from "@/api/endpoints";
import axiosClient from "@/api/axiosClient";
import type {
  FetchParams,
  FetchResult,
} from "@/components/dataTable/usePaginatedData";
import type { RolePayload, Role } from "@/types/roles";
import type { ApiResponse, PaginatedResponse } from "@/types/response";

const { GET_ALL_ROLES, ADD_ROLE, UPDATE_ROLE, DELETE_ROLE_BY_ID } =
  ROLE_ENDPOINTS;

export const getAllRoles = async ({
  page,
  rowsPerPage,
  orderBy,
  order,
  query,
}: FetchParams): Promise<FetchResult<Role>> => {
  const { data } = await axiosClient.get<ApiResponse<PaginatedResponse<Role>>>(
    GET_ALL_ROLES,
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

export const addRole = async (payload: RolePayload) => {
  const { data } = await axiosClient.post(ADD_ROLE, payload);
  return data;
};

export const updateRole = async (payload: RolePayload) => {
  const { data } = await axiosClient.put(UPDATE_ROLE, payload);
  return data;
};

export const deleteRole = async (id: string) => {
  const { data } = await axiosClient.delete(DELETE_ROLE_BY_ID(id));
  return data;
};
