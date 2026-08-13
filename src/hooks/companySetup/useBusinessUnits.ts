import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  addBusinessUnit,
  deleteBusinessUnit,
  getAllBusinessUnits,
  getBusinessUnitById,
  updateBusinessUnit,
} from "@/api/companySetup/businessUnitController";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type {
  AddBusinessUnitPayload,
  BusinessUnitPayload,
} from "@/types/companySetup/businessUnit";

const {
  ADD_BUSINESS_UNIT_SUCCESS,
  UPDATE_BUSINESS_UNIT_SUCCESS,
  DELETE_BUSINESS_UNIT_SUCCESS,
} = SUCCESS_MESSAGES;
const {
  ADD_BUSINESS_UNIT_FAILURE,
  UPDATE_BUSINESS_UNIT_FAILURE,
  DELETE_BUSINESS_UNIT_FAILURE,
} = ERROR_MESSAGES;

export const useGetBusinessUnits = () => {
  return useQuery({
    queryKey: ["businessUnits", "dropdown"],
    queryFn: async () => {
      const res = await getAllBusinessUnits({
        page: 0,
        rowsPerPage: 1000,
        orderBy: "name",
        order: "asc",
      });
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useGetBusinessUnitById = (id?: number | string) => {
  return useQuery({
    queryKey: ["businessUnit", id],
    queryFn: () => getBusinessUnitById(String(id)),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useAddBusinessUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AddBusinessUnitPayload) =>
      addBusinessUnit(payload),
    onSuccess: () => {
      toast.success(ADD_BUSINESS_UNIT_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["businessUnits"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : ADD_BUSINESS_UNIT_FAILURE;
      toast.error(message);
    },
  });
};

export const useUpdateBusinessUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: BusinessUnitPayload) => updateBusinessUnit(payload),
    onSuccess: () => {
      toast.success(UPDATE_BUSINESS_UNIT_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["businessUnits"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : UPDATE_BUSINESS_UNIT_FAILURE;
      toast.error(message);
    },
  });
};

export const useDeleteBusinessUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBusinessUnit,
    onSuccess: () => {
      toast.success(DELETE_BUSINESS_UNIT_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["businessUnits"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : DELETE_BUSINESS_UNIT_FAILURE;
      toast.error(message);
    },
  });
};