import { COMPANY_SETUP_ENDPOINTS } from "@/api/endpoints";
import axiosClient from "@/api/axiosClient";
import type {
  CompanyConfiguration,
  CompanyConfigurationPayload,
} from "@/types/companySetup/configuration";

const { SAVE_CONFIGURATION, GET_CONFIGURATION } = COMPANY_SETUP_ENDPOINTS;

export const getConfiguration = async (
  companyProfileId: string,
): Promise<CompanyConfiguration> => {
  const { data } = await axiosClient.get(GET_CONFIGURATION(companyProfileId));
  return data.responseData;
};

export const saveConfiguration = async (
  payload: CompanyConfigurationPayload,
) => {
  const { data } = await axiosClient.post(SAVE_CONFIGURATION, payload);
  return data;
};