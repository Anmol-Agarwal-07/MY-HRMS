import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  getConfiguration,
  saveConfiguration,
} from "@/api/companySetup/configurationController";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type { CompanyConfigurationPayload } from "@/types/companySetup/configuration";

const { SAVE_CONFIGURATION_SUCCESS } = SUCCESS_MESSAGES;
const { SAVE_CONFIGURATION_FAILURE } = ERROR_MESSAGES;

export const useGetConfiguration = (companyProfileId?: number | string) => {
  return useQuery({
    queryKey: ["configuration", companyProfileId],
    queryFn: () => getConfiguration(String(companyProfileId)),
    enabled: !!companyProfileId,
    staleTime: 5 * 60 * 1000,
  });
};

export const useSaveConfiguration = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CompanyConfigurationPayload) =>
      saveConfiguration(payload),
    onSuccess: () => {
      toast.success(SAVE_CONFIGURATION_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["configuration"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : SAVE_CONFIGURATION_FAILURE;
      toast.error(message);
    },
  });
};