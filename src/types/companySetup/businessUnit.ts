import type { CompanyProfile } from "@/types/companySetup/companyProfile";

export interface BusinessUnit {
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

export interface BusinessUnitPayload {
  id?: number;
  companyProfileId: number;
  name: string;
  code: string;
  description: string;
  isActive: boolean;
}

export type AddBusinessUnitPayload = Omit<BusinessUnitPayload, "id">;
