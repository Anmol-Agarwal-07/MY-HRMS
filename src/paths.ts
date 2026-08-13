export const PATHS = {
  LOGIN: "/Account/Login",
  FORGOT_PASSWORD: "/Account/ForgotPassword",
  RESET_PASSWORD: "/Account/ResetPassword",

  HOME: "/Home",
  DASHBOARD: "Dashboard",
  OVERVIEW: "Overview",
  CALENDAR: "Calendar",

  LEAVE_TRACKER: "/LeaveTracker",
  LEAVE_BALANCE: "LeaveBalance",
  LEAVE_REQUESTS: "LeaveRequests",
  LEAVE_SUMMARY: "LeaveSummary",
  HOLIDAYS: "Holidays",

  ROLES: "/Roles",
  ROLE_PERMISSIONS: "/RolePermissions",
  USERS: "/Users",

  EMPLOYEES: "/Employees",
  EMPLOYEE_ADD: "/Employees/add",
  EMPLOYEE_EDIT: "/Employees/:id",

  ATTENDANCE: "/Attendance",

  DEPARTMENTS: "Departments",
  DESIGNATIONS: "Designations",
  OFFICE_LOCATIONS: "OfficeLocations",

  COMPANY_SETUP: "/CompanySetup",
  COMPANY_PROFILE: "CompanyProfile",
  BRANCHES: "Branches",
  BUSINESS_UNITS: "BusinessUnits",
  COST_CENTERS: "CostCenters",
  COMPANY_CONFIGURATION: "Configuration",

  FORBIDDEN: "/Forbidden",
} as const;
