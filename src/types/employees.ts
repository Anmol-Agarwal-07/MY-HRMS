export interface Employee {
  id: number;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  reportingManagerId: number | null;
  reportingManager: string | null;
  officeLocationId: number | null;
  officeLocation: string | null;
  departmentTypeId: number | null;
  departmentType: string | null;
  designationTypeId: number | null;
  designationType: string | null;
  joiningDate: string;
  isActive: boolean;
  createdDate: string;
}

export interface EmployeePayload {
  id?: number;
  employeeCode?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  reportingManagerId?: number | null;
  officeLocationId?: number | null;
  departmentTypeId?: number | null;
  designationTypeId?: number | null;
  joiningDate?: string | null;
  isActive?: boolean;
}

export interface EmployeeEmergencyContact {
  id: number;
  employeeId: number;
  primaryContactName: string;
  primaryRelationship: string;
  primaryPhoneNumber: string;
  primaryEmail: string;
  primaryAddress: string;
  secondaryContactName: string;
  secondaryRelationship: string;
  secondaryPhoneNumber: string;
  secondaryEmail: string;
  secondaryAddress: string;
  createdDate: string | null;
  updatedDate: string | null;
}

export interface EmployeeEmergencyContactPayload {
  id?: number;
  employeeId: number;
  primaryContactName: string;
  primaryRelationship: string;
  primaryPhoneNumber: string;
  primaryEmail: string;
  primaryAddress: string;
  secondaryContactName: string;
  secondaryRelationship: string;
  secondaryPhoneNumber: string;
  secondaryEmail: string;
  secondaryAddress: string;
  createdDate?: string;
  updatedDate?: string;
}

export interface EmployeeIdentityBank {
  id: number;
  employeeId: number;
  panNumber: string;
  aadhaarNumber: string;
  uanNumber: string;
  pfNumber: string;
  esiNumber: string;
  passportNumber: string;
  passportExpiryDate: string | null;
  bankName: string;
  bankBranchName: string;
  bankAccountHolderName: string;
  bankAccountNumber: string;
  ifscCode: string;
  accountType: string;
  createdDate: string;
  updatedDate: string;
}

export interface EmployeeIdentityBankPayload {
  id?: number;
  employeeId: number;
  panNumber: string;
  aadhaarNumber: string;
  uanNumber: string;
  pfNumber: string;
  esiNumber: string;
  passportNumber: string;
  passportExpiryDate: string | null;
  bankName: string;
  bankBranchName: string;
  bankAccountHolderName: string;
  bankAccountNumber: string;
  ifscCode: string;
  accountType: string;
}

export interface EmployeeDocument {
  id: number;
  employeeId: number;
  documentType: string;
  documentName: string;
  documentNumber: string;
  issuedCountry: string | null;
  issuedDate: string | null;
  expiryDate: string | null;
  file: string;
  downloadUrl: string;
  createdDate: string;
  updatedDate: string | null;
}

export interface EmployeeDocumentPayload {
  id?: number;
  employeeId: number;
  documentType: string;
  documentName: string;
  documentNumber: string;
  issuedCountry: string | null;
  issuedDate: string | null;
  expiryDate: string | null;
  file: File | null;
}

export interface UploadDocumentFormValues {
  id: number | null;
  employeeId: number | null;
  documentType: string;
  documentName: string;
  documentNumber: string;
  issuedCountry: string | null;
  issuedDate: string;
  expiryDate: string;
  file: File | string | null;
  downloadUrl: string;
  createdDate: string;
  updatedDate: string | null;
}

export type DocumentType = string;
