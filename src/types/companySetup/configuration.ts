export interface CompanyConfiguration {
  id: number;
  companyProfileId: number;
  workingDays: string;
  weeklyOffs: string;
  financialYearStartMonth: number;
  payrollCycleStartDay: number;
  payrollCycleEndDay: number;
  isActive: boolean;
  createdDate?: string;
  updatedDate?: string | null;
}

export interface CompanyConfigurationPayload {
  id?: number;
  companyProfileId: number;
  workingDays: string;
  weeklyOffs: string;
  financialYearStartMonth: number;
  payrollCycleStartDay: number;
  payrollCycleEndDay: number;
  isActive: boolean;
}
