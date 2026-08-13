export interface CostCenter {
  id: number;
  costCenterName: string;
  costCenterCode: string;
  description: string;
  companyProfileId: number;
  isActive: boolean;
  createdDate: string;
}

export interface CostCenterPayload {
  id?: number;
  costCenterName: string;
  costCenterCode: string;
  description: string;
  companyProfileId: number;
  isActive: boolean;
}