import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  addCostCenter,
  deleteCostCenter,
  getAllCostCenters,
  getCostCenterById,
  updateCostCenter,
} from "@/api/companySetup/costCenterController";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type {
  AddCostCenterPayload,
  CostCenterPayload,
} from "@/types/companySetup/costCenter";

const { ADD_COST_CENTER_SUCCESS, UPDATE_COST_CENTER_SUCCESS, DELETE_COST_CENTER_SUCCESS } =
  SUCCESS_MESSAGES;
const { ADD_COST_CENTER_FAILURE, UPDATE_COST_CENTER_FAILURE, DELETE_COST_CENTER_FAILURE } =
  ERROR_MESSAGES;

export const useGetCostCenters = () => {
  return useQuery({
    queryKey: ["costCenters", "dropdown"],
    queryFn: async () => {
      const res = await getAllCostCenters({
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

export const useGetCostCenterById = (id?: number | string) => {
  return useQuery({
    queryKey: ["costCenter", id],
    queryFn: () => getCostCenterById(String(id)),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useAddCostCenter = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AddCostCenterPayload) => addCostCenter(payload),
    onSuccess: () => {
      toast.success(ADD_COST_CENTER_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["costCenters"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : ADD_COST_CENTER_FAILURE;
      toast.error(message);
    },
  });
};

export const useUpdateCostCenter = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CostCenterPayload) => updateCostCenter(payload),
    onSuccess: () => {
      toast.success(UPDATE_COST_CENTER_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["costCenters"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : UPDATE_COST_CENTER_FAILURE;
      toast.error(message);
    },
  });
};

export const useDeleteCostCenter = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCostCenter,
    onSuccess: () => {
      toast.success(DELETE_COST_CENTER_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["costCenters"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : DELETE_COST_CENTER_FAILURE;
      toast.error(message);
    },
  });
};