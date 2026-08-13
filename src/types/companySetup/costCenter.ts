import type { CompanyProfile } from "@/types/companySetup/companyProfile";

export interface CostCenter {
  id: number;
  companyProfileId: number;
  companyProfile: CompanyProfile | null;
  name: string;
  code: string;
  description: string | null;
  isActive: boolean;
  createdDate: string;
  updatedDate: string | null;
}

export interface CostCenterPayload {
  id?: number;
  companyProfileId: number;
  name: string;
  code: string;
  description: string;
  isActive: boolean;
}

export type AddCostCenterPayload = Omit<CostCenterPayload, "id">;
