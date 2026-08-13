import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  addCompanyProfile,
  getAllCompanyProfiles,
  getCompanyProfileById,
  updateCompanyProfile,
} from "@/api/companySetup/companyProfileController";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type {
  AddCompanyProfilePayload,
  CompanyProfilePayload,
} from "@/types/companySetup/companyProfile";

const { ADD_COMPANY_PROFILE_SUCCESS, UPDATE_COMPANY_PROFILE_SUCCESS } =
  SUCCESS_MESSAGES;
const { ADD_COMPANY_PROFILE_FAILURE, UPDATE_COMPANY_PROFILE_FAILURE } =
  ERROR_MESSAGES;

export const useGetCompanyProfiles = () => {
  return useQuery({
    queryKey: ["companyProfiles", "dropdown"],
    queryFn: async () => {
      const res = await getAllCompanyProfiles({
        page: 0,
        rowsPerPage: 1000,
        orderBy: "brandName",
        order: "asc",
      });
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useGetCompanyProfileById = (id?: number | string) => {
  return useQuery({
    queryKey: ["companyProfile", id],
    queryFn: () => getCompanyProfileById(String(id)),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useAddCompanyProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AddCompanyProfilePayload) =>
      addCompanyProfile(payload),
    onSuccess: () => {
      toast.success(ADD_COMPANY_PROFILE_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["companyProfiles"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : ADD_COMPANY_PROFILE_FAILURE;
      toast.error(message);
    },
  });
};

export const useUpdateCompanyProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CompanyProfilePayload) =>
      updateCompanyProfile(payload),
    onSuccess: () => {
      toast.success(UPDATE_COMPANY_PROFILE_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["companyProfiles"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : UPDATE_COMPANY_PROFILE_FAILURE;
      toast.error(message);
    },
  });
};