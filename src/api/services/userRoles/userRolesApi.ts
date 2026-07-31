import { USER_ROLES } from "@/api/endpoints";
import axiosClient from "@/api/axiosClient";
import type { UserRoleDeletePayload, UserRolePayload } from "@/types/userRole";

const { GET_USER_ROLE_BY_USER_ID, ADD_UPDATE_USER_ROLE, REMOVE_USER_ROLE } =
  USER_ROLES;

export const getUserRoleByUserId = async (id: string) => {
  const response = await axiosClient.get(GET_USER_ROLE_BY_USER_ID(id));
  return response.data.responseData;
};

export const addUpdateUserRole = async (payload: UserRolePayload) => {
  const { data } = await axiosClient.post(ADD_UPDATE_USER_ROLE, payload);
  return data;
};

export const deleteUserRole = async (payload: UserRoleDeletePayload) => {
  const { data } = await axiosClient.delete(REMOVE_USER_ROLE, {
    data: payload,
  });
  return data;
};
