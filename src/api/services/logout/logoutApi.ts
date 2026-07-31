import axiosClient from "@/api/axiosClient";
import { ACCOUNT_ENDPOINTS } from "@/api/endpoints";

const { LOGOUT: LOGOUT_URL } = ACCOUNT_ENDPOINTS;

export const logout = async () => {
  const response = await axiosClient.get(LOGOUT_URL);
  return response.data;
};
