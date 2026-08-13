export interface BusinessUnit {
  id: number;
  businessUnitName: string;
  businessUnitCode: string;
  description: string;
  companyProfileId: number;
  isActive: boolean;
  createdDate: string;
}

export interface BusinessUnitPayload {
  id?: number;
  businessUnitName: string;
  businessUnitCode: string;
  description: string;
  companyProfileId: number;
  isActive: boolean;
}