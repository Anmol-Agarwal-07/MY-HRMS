import axiosClient from "@/api/axiosClient";
import { ACCOUNT_ENDPOINTS } from "@/api/endpoints";

const { FORGOT_PASSWORD } = ACCOUNT_ENDPOINTS;

export const forgotPassword = async (email: string) => {
  const response = await axiosClient.get(FORGOT_PASSWORD(email));
  return response.data;
};
