export interface Branch {
  id: number;
  branchName: string;
  branchCode: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  phoneNumber: string;
  email: string;
  companyProfileId: number;
  isActive: boolean;
  createdDate: string;
}

export interface BranchPayload {
  id?: number;
  branchName: string;
  branchCode: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  phoneNumber: string;
  email: string;
  companyProfileId: number;
  isActive: boolean;
}