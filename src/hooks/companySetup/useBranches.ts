import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  addBranch,
  deleteBranch,
  getAllBranches,
  getBranchById,
  updateBranch,
} from "@/api/companySetup/branchController";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
import type {
  AddBranchPayload,
  BranchPayload,
} from "@/types/companySetup/branch";

const { ADD_BRANCH_SUCCESS, UPDATE_BRANCH_SUCCESS, DELETE_BRANCH_SUCCESS } =
  SUCCESS_MESSAGES;
const { ADD_BRANCH_FAILURE, UPDATE_BRANCH_FAILURE, DELETE_BRANCH_FAILURE } =
  ERROR_MESSAGES;

export const useGetBranches = () => {
  return useQuery({
    queryKey: ["branches", "dropdown"],
    queryFn: async () => {
      const res = await getAllBranches({
        page: 0,
        rowsPerPage: 1000,
        orderBy: "branchName",
        order: "asc",
      });
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useGetBranchById = (id?: number | string) => {
  return useQuery({
    queryKey: ["branch", id],
    queryFn: () => getBranchById(String(id)),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useAddBranch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AddBranchPayload) => addBranch(payload),
    onSuccess: () => {
      toast.success(ADD_BRANCH_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["branches"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : ADD_BRANCH_FAILURE;
      toast.error(message);
    },
  });
};

export const useUpdateBranch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: BranchPayload) => updateBranch(payload),
    onSuccess: () => {
      toast.success(UPDATE_BRANCH_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["branches"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : UPDATE_BRANCH_FAILURE;
      toast.error(message);
    },
  });
};

export const useDeleteBranch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBranch,
    onSuccess: () => {
      toast.success(DELETE_BRANCH_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["branches"] });
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : DELETE_BRANCH_FAILURE;
      toast.error(message);
    },
  });
};