import { ACCOUNT_ENDPOINTS } from "@/api/endpoints";
import type { ResetPassword } from "@/types/resetPassword";
import axiosClient from "@/api/axiosClient";

const { RESET_PASSWORD } = ACCOUNT_ENDPOINTS;

export const resetPassword = async (payload: ResetPassword) => {
  const response = await axiosClient.post(RESET_PASSWORD, payload);
  return response.data;
};
