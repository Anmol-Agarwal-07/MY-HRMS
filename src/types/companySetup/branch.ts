import type { CompanyProfile } from "@/types/companySetup/companyProfile";

export interface Branch {
  id: number;
  companyProfileId: number;
  companyProfile: CompanyProfile | null;
  branchName: string;
  branchCode: string;
  address: string;
  city: string | null;
  state: string | null;
  country: string | null;
  postalCode: string | null;
  isActive: boolean;
  createdDate: string;
  updatedDate: string | null;
}

export interface BranchPayload {
  id?: number;
  companyProfileId: number;
  branchName: string;
  branchCode: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  isActive: boolean;
}

export type AddBranchPayload = Omit<BranchPayload, "id">;
