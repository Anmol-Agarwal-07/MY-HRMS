import axiosClient from "@/api/axiosClient";
import { ROLE_PERMISSION_ENDPOINTS } from "@/api/endpoints";

import type {
  FetchParams,
  FetchResult,
} from "@/components/dataTable/usePaginatedData";

import type { ApiResponse, PaginatedResponse } from "@/types/response";
import type {
  Permission,
  RolePermissionPayload,
} from "@/types/rolePermissions";

const {
  GET_ALL_PERMISSIONS,
  GET_PERMISSION_BY_ROLE_ID,
  ADD_UPDATE_PERMISSION,
  BULK_ADD_UPDATE_PERMISSION,
  //   DELETE_PERMISSION,
} = ROLE_PERMISSION_ENDPOINTS;

export const getAllPermissions = async ({
  page,
  rowsPerPage,
  orderBy,
  order,
  query,
}: FetchParams): Promise<FetchResult<Permission>> => {
  const { data } = await axiosClient.get<
    ApiResponse<PaginatedResponse<string>>
  >(GET_ALL_PERMISSIONS, {
    params: {
      pageNumber: page + 1,
      pageSize: rowsPerPage,
      search: query,
      sortBy: orderBy,
      sortDirection: order,
    },
  });

  const permissions: Permission[] = data.responseData.items.map((item) => {
    const [module = "", permission = ""] = item.split(".");

    return {
      id: item,
      key: item,
      module,
      permission,
    };
  });

  return {
    data: permissions,
    total: data.responseData.totalCount,
  };
};

export const getRolePermissions = async (id: string) => {
  const response = await axiosClient.get(GET_PERMISSION_BY_ROLE_ID(id));
  return response.data.responseData;
};

export const addOrUpdateRolePermissions = async (
  payload: RolePermissionPayload,
) => {
  const { data } = await axiosClient.post(ADD_UPDATE_PERMISSION, payload);
  return data;
};

export const bulkAddUpdateRolePermissions = async (
  payload: RolePermissionPayload[],
) => {
  const { data } = await axiosClient.post(BULK_ADD_UPDATE_PERMISSION, payload);
  return data;
};

// export const deletePermission = async (permissionKey: string) => {
//   const { data } = await axiosClient.delete(DELETE_PERMISSION(permissionKey));

//   return data;
// };
