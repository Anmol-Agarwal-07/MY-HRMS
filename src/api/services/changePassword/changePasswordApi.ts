import { ACCOUNT_ENDPOINTS } from "@/api/endpoints";
import axiosClient from "@/api/axiosClient";
import type { ChangePassword } from "@/types/changePassword";

const { CHANGE_PASSWORD } = ACCOUNT_ENDPOINTS;

export const changePassword = async (payload: ChangePassword) => {
  const response = await axiosClient.post(CHANGE_PASSWORD, payload);
  return response.data;
};
