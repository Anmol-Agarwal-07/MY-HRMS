import { ACCOUNT_ENDPOINTS } from "@/api/endpoints";
import axiosClient from "@/api/axiosClient";
import type {
  FetchParams,
  FetchResult,
} from "@/components/dataTable/usePaginatedData";
import type { User, UserPayload } from "@/types/users";
import type { ApiResponse, PaginatedResponse } from "@/types/response";

const {
  GET_ALL_USERS,
  ADD_USER,
  UPDATE_USER,
  DELETE_USER_BY_ID,
  GET_USER_BY_ID,
} = ACCOUNT_ENDPOINTS;

export const getUserById = async (id: string) => {
  const response = await axiosClient.get(GET_USER_BY_ID(id));
  return response.data.responseData;
};

export const getAllUsers = async ({
  page,
  rowsPerPage,
  orderBy,
  order,
  query,
}: FetchParams): Promise<FetchResult<User>> => {
  const { data } = await axiosClient.get<ApiResponse<PaginatedResponse<User>>>(
    GET_ALL_USERS,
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

export const addUser = async (payload: UserPayload) => {
  const { data } = await axiosClient.post(ADD_USER, payload);
  return data;
};

export const updateUser = async (payload: UserPayload) => {
  const { data } = await axiosClient.post(UPDATE_USER, payload);
  return data;
};

export const deleteUser = async (id: string | number) => {
  const { data } = await axiosClient.delete(DELETE_USER_BY_ID(id));
  return data;
};
