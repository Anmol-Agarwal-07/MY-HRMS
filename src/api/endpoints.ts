export const ACCOUNT_ENDPOINTS = {
  REGISTER_USER: "/account/registerUser",
  ADD_USER: "/account/addUser",
  UPDATE_USER: "/account/updateUser",
  LOGIN: "/account/login",
  LOGOUT: "/account/logout",
  FORGOT_PASSWORD: (email: string) => `/account/forgotPassword/${email}`,
  RESET_PASSWORD: "/account/resetPassword",
  GET_ALL_USERS: "/account/getAllUser",
  GET_USER_BY_ID: (id: number | string) => `/account/getUserById/${id}`,
  DELETE_USER_BY_ID: (id: number | string) => `/account/deleteUserById/${id}`,
  ACTIVATE_USER: (id: number | string) => `/account/activateUser/${id}`,
  DEACTIVATE_USER: (id: number | string) => `/account/deactivateUser/${id}`,
  CHANGE_PASSWORD: "/account/changePassword",
  IS_EMAIL_AVAILABLE: (email: string) => `/account/isEmailAvailable/${email}`,
} as const;

export const ROLE_ENDPOINTS = {
  ADD_ROLE: "/role/addRole",
  UPDATE_ROLE: "/role/updateRole",
  GET_ALL_ROLES: "/role/getAllRoles",
  GET_ROLE_BY_ID: (id: number | string) => `/role/getRoleById/${id}`,
  DELETE_ROLE_BY_ID: (id: number | string) => `/role/deleteRoleById/${id}`,
} as const;

export const ROLE_PERMISSION_ENDPOINTS = {
  GET_ALL_PERMISSIONS: "/rolePermission/getAllPermissions",
  GET_PERMISSION_BY_ROLE_ID: (id: string) =>
    `/rolePermission/getPermissionsByRole/${id}`,
  ADD_UPDATE_PERMISSION: "/rolePermission/addOrUpdate",
  BULK_ADD_UPDATE_PERMISSION: "/rolePermission/bulkAddUpdate",
  // DELETE_PERMISSION: (key: string) => `/permission/${key}`,
};

export const DEPARTMENT_ENDPOINTS = {
  ADD_DEPARTMENT: "/department/addDepartment",
  UPDATE_DEPARTMENT: "/department/updateDepartment",
  GET_ALL_DEPARTMENTS: "/department/getAllDepartments",
  GET_DEPARTMENT_BY_ID: (id: number | string) =>
    `/department/getDepartmentById/${id}`,
  DELETE_DEPARTMENT_BY_ID: (id: number | string) =>
    `/department/deleteDepartmentById/${id}`,
} as const;

export const DESIGNATION_ENDPOINTS = {
  ADD_DESIGNATION: "/designation/addDesignation",
  UPDATE_DESIGNATION: "/designation/updateDesignation",
  GET_ALL_DESIGNATIONS: "/designation/getAllDesignations",
  GET_DESIGNATION_BY_ID: (id: number | string) =>
    `/designation/getDesignationById/${id}`,
  DELETE_DESIGNATION_BY_ID: (id: number | string) =>
    `/designation/deleteDesignationById/${id}`,
} as const;

export const EMPLOYEE_ENDPOINTS = {
  ADD_EMPLOYEE: "/employees/addEmployee",
  GET_ALL_EMPLOYEES: "/employees/getAllEmployees",
  GET_EMPLOYEE_BY_ID: (id: number | string) =>
    `/employees/getEmployeeById/${id}`,
  UPDATE_EMPLOYEE: `/employees/updateEmployeeById`,
  DELETE_EMPLOYEE: (id: number | string) =>
    `/employees/deleteEmployeeById/${id}`,
  GET_EMPLOYEE_EMERGENCY_CONTACT_DETAILS: (id: number | string) =>
    `/employeeEmergencyContacts/${id}`,
  ADD_EMPLOYEE_EMERGENCY_CONTACT_DETAILS: "/employeeEmergencyContacts/setup",
  UPDATE_EMPLOYEE_EMERGENCY_CONTACT_DETAILS:
    "/employeeEmergencyContacts/updateEmergencyContact",
  GET_EMPLOYEE_IDENTITY_BANK_DETAILS: (id: string) =>
    `/employeeIdentityBank/${id}`,
  ADD_EMPLOYEE_IDENTITY_BANK_DETAILS: "/employeeIdentityBank/setup",
  UPDATE_EMPLOYEE_IDENTITY_BANK_DETAILS: "/employeeIdentityBank/update",
  UPLOAD_DOCUMENT: "/employeeDocuments/uploadDocument",
  GET_EMPLOYEE_DOCUMENTS: (employeeId: string) =>
    `/employeeDocuments/getEmployeeDocuments/${employeeId}`,
  GET_DOCUMENT_TYPES: "/employeeDocuments/getDocumentTypes",
  UPDATE_DOCUMENT: "/employeeDocuments/updateDocument",
  DELETE_DOCUMENT: (id: number | string) =>
    `/employeeDocuments/deleteDocument/${id}`,
  DOWNLOAD_DOCUMENT: (id: number | string) =>
    `/employeeDocuments/downloadDocument/${id}`,
} as const;

export const OFFICE_LOCATION_ENDPOINTS = {
  ADD_OFFICE_LOCATION: "/officeLocations/addOfficeLocation",
  GET_ALL_OFFICE_LOCATIONS: "/officeLocations/getAllOfficeLocations",
  GET_OFFICE_LOCATION_BY_ID: (id: number | string) =>
    `/officeLocations/getOfficeLocationById/${id}`,
  UPDATE_OFFICE_LOCATION_BY_ID: `/officeLocations/updateOfficeLocationById`,
  DELETE_OFFICE_LOCATION_BY_ID: (id: number | string) =>
    `/officeLocations/deleteOfficeLocationById/${id}`,
} as const;

export const USER_ROLES = {
  ADD_UPDATE_USER_ROLE: "/userRoles/addOrUpdate",
  GET_USER_ROLE_BY_USER_ID: (userId: number | string) =>
    `userRoles/getRolesByUser/${userId}`,
  REMOVE_USER_ROLE: "/userRoles/removeRole",
};

export const COMPANY_SETUP_ENDPOINTS = {
  // Company Profile
  ADD_COMPANY_PROFILE: "/companySetup/addCompanyProfile",
  UPDATE_COMPANY_PROFILE: "/companySetup/updateCompanyProfile",
  GET_ALL_COMPANY_PROFILES: "/companySetup/getAllCompanyProfiles",
  GET_COMPANY_PROFILE_BY_ID: (id: number | string) =>
    `/companySetup/getCompanyProfileById/${id}`,

  // Branch
  ADD_BRANCH: "/companySetup/addBranch",
  UPDATE_BRANCH: "/companySetup/updateBranch",
  GET_ALL_BRANCHES: "/companySetup/getAllBranches",
  GET_BRANCH_BY_ID: (id: number | string) =>
    `/companySetup/getBranchById/${id}`,
  DELETE_BRANCH_BY_ID: (id: number | string) =>
    `/companySetup/deleteBranchById/${id}`,

  // Business Unit
  ADD_BUSINESS_UNIT: "/companySetup/addBusinessUnit",
  UPDATE_BUSINESS_UNIT: "/companySetup/updateBusinessUnit",
  GET_ALL_BUSINESS_UNITS: "/companySetup/getAllBusinessUnits",
  GET_BUSINESS_UNIT_BY_ID: (id: number | string) =>
    `/companySetup/getBusinessUnitById/${id}`,
  DELETE_BUSINESS_UNIT_BY_ID: (id: number | string) =>
    `/companySetup/deleteBusinessUnitById/${id}`,

  // Cost Center
  ADD_COST_CENTER: "/companySetup/addCostCenter",
  UPDATE_COST_CENTER: "/companySetup/updateCostCenter",
  GET_ALL_COST_CENTERS: "/companySetup/getAllCostCenters",
  GET_COST_CENTER_BY_ID: (id: number | string) =>
    `/companySetup/getCostCenterById/${id}`,
  DELETE_COST_CENTER_BY_ID: (id: number | string) =>
    `/companySetup/deleteCostCenterById/${id}`,

  // Configuration
  SAVE_CONFIGURATION: "/companySetup/saveConfiguration",
  GET_CONFIGURATION: (companyProfileId: number | string) =>
    `/companySetup/getConfiguration/${companyProfileId}`,
} as const;
