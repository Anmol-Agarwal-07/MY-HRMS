export interface CompanyProfile {
  id: number;
  companyName: string;
  legalName: string;
  registrationNumber: string;
  taxId: string;
  email: string;
  phoneNumber: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  website: string;
  isActive: boolean;
  createdDate: string;
}

export interface CompanyProfilePayload {
  id?: number;
  companyName: string;
  legalName: string;
  registrationNumber: string;
  taxId: string;
  email: string;
  phoneNumber: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  website: string;
  isActive: boolean;
}