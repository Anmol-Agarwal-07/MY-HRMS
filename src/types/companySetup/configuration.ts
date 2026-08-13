export interface CompanyConfiguration {
  id: number;
  companyProfileId: number;
  companyName: string;
  timeZone: string;
  dateFormat: string;
  currency: string;
  fiscalYearStart: string;
  fiscalYearEnd: string;
  workWeekStart: string;
  workWeekEnd: string;
  isActive: boolean;
  createdDate: string;
}

export interface CompanyConfigurationPayload {
  id?: number;
  companyProfileId: number;
  timeZone: string;
  dateFormat: string;
  currency: string;
  fiscalYearStart: string;
  fiscalYearEnd: string;
  workWeekStart: string;
  workWeekEnd: string;
  isActive: boolean;
}