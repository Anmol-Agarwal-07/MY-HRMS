import { ACCOUNT_ENDPOINTS } from "@/api/endpoints";
import type { LoginPayload } from "@/types/login";
import axiosClient from "@/api/axiosClient";

const { LOGIN: LOGIN_URL } = ACCOUNT_ENDPOINTS;

export const login = async (payload: LoginPayload) => {
  const response = await axiosClient.post(LOGIN_URL, payload);
  return response.data;
};
