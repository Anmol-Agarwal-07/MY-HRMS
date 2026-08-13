export interface CompanyProfile {
  id: number;
  legalName: string;
  brandName: string;
  logoUrl: string | null;
  gstNumber: string | null;
  panNumber: string | null;
  tanNumber: string | null;
  registeredOfficeAddress: string;
  website: string | null;
  email: string | null;
  phoneNumber: string | null;
  isActive: boolean;
  createdDate: string;
  updatedDate: string | null;
}

export interface CompanyProfilePayload {
  id?: number;
  legalName: string;
  brandName: string;
  logoUrl: string;
  gstNumber: string;
  panNumber: string;
  tanNumber: string;
  registeredOfficeAddress: string;
  website: string;
  email: string;
  phoneNumber: string;
  isActive: boolean;
}

export type AddCompanyProfilePayload = Omit<CompanyProfilePayload, "id">;
