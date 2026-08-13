import { lazy } from "react";
import { Navigate, type RouteObject } from "react-router-dom";
import { PATHS } from "@/paths";
import PermissionGuard from "@/permissions/PermissionGuard";

export { PATHS } from "@/paths";

// Root Redirect
const RootRedirect = lazy(() => import("@/RootRedirect"));

// Not Found
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));
const ForbiddenPage = lazy(() => import("@/pages/ForbiddenPage"));

// Public
const Login = lazy(() => import("@/pages/publicRoutes/login"));
const ForgotPassword = lazy(
  () => import("@/pages/publicRoutes/forgotPassword"),
);
const ResetPassword = lazy(() => import("@/pages/publicRoutes/resetPassword"));

// Protected
const HomeLayout = lazy(() => import("@/pages/protectedRoutes/home"));
const LeaveTrackerLayout = lazy(
  () => import("@/pages/protectedRoutes/leaveTracker"),
);
const Overview = lazy(() => import("@/pages/protectedRoutes/home/overview"));
const Dashboard = lazy(() => import("@/pages/protectedRoutes/home/dashboard"));
const Calendar = lazy(() => import("@/pages/protectedRoutes/home/calendar"));
const LeaveBalance = lazy(
  () => import("@/pages/protectedRoutes/leaveTracker/leaveBalance"),
);
const LeaveSummary = lazy(
  () => import("@/pages/protectedRoutes/leaveTracker/leaveSummary"),
);
const LeaveRequests = lazy(
  () => import("@/pages/protectedRoutes/leaveTracker/leaveRequests"),
);
const Holidays = lazy(
  () => import("@/pages/protectedRoutes/leaveTracker/holidays"),
);
const Roles = lazy(() => import("@/pages/protectedRoutes/roles"));
const RolePermissions = lazy(
  () => import("@/pages/protectedRoutes/rolePermissions"),
);
const Users = lazy(() => import("@/pages/protectedRoutes/users"));
const Employees = lazy(() => import("@/pages/protectedRoutes/employees"));
const EmployeeFormPage = lazy(
  () => import("@/pages/protectedRoutes/employees/components/EmployeeForm"),
);
const Designations = lazy(() => import("@/pages/protectedRoutes/designations"));
const Departments = lazy(() => import("@/pages/protectedRoutes/departments"));
const OfficeLocations = lazy(
  () => import("@/pages/protectedRoutes/officeLocations"),
);
const CompanySetupLayout = lazy(
  () => import("@/pages/protectedRoutes/companySetup"),
);
const CompanyProfile = lazy(
  () => import("@/pages/protectedRoutes/companySetup/companyProfile"),
);
const Branches = lazy(
  () => import("@/pages/protectedRoutes/companySetup/branches"),
);
const BusinessUnits = lazy(
  () => import("@/pages/protectedRoutes/companySetup/businessUnits"),
);
const CostCenters = lazy(
  () => import("@/pages/protectedRoutes/companySetup/costCenters"),
);
const Configuration = lazy(
  () => import("@/pages/protectedRoutes/companySetup/configuration"),
);
const Attendance = lazy(() => import("@/pages/protectedRoutes/attendance"));

// Layouts
const PublicLayout = lazy(() => import("@/pages/publicRoutes"));
const PrivateLayout = lazy(() => import("@/pages/protectedRoutes"));

type AppRouteObject = RouteObject & {
  handle?: {
    title?: string;
    subtitle?: string;
  };
  children?: AppRouteObject[];
};

export const routes: AppRouteObject[] = [
  {
    path: "/",
    element: <RootRedirect />,
  },
  {
    element: <PublicLayout />,
    children: [
      {
        path: PATHS.LOGIN,
        element: <Login />,
        handle: { title: "Login" },
      },
      {
        path: PATHS.FORGOT_PASSWORD,
        element: <ForgotPassword />,
        handle: { title: "Forgot Password" },
      },
      {
        path: PATHS.RESET_PASSWORD,
        element: <ResetPassword />,
        handle: { title: "Reset Password" },
      },
    ],
  },
  {
    element: <PrivateLayout />,
    children: [
      {
        path: PATHS.HOME,
        element: (
          <PermissionGuard permission="dashboard.view">
            <HomeLayout />
          </PermissionGuard>
        ),
        handle: { title: "Home" },
        children: [
          {
            index: true,
            element: <Navigate to={PATHS.OVERVIEW} replace />,
          },
          {
            path: PATHS.OVERVIEW,
            element: <Overview />,
            handle: {
              title: "Overview",
              subtitle: "Quick insights and summary",
            },
          },
          {
            path: PATHS.DASHBOARD,
            element: <Dashboard />,
            handle: {
              title: "Dashboard",
              subtitle: "Track performance and metrics",
            },
          },
          {
            path: PATHS.CALENDAR,
            element: <Calendar />,
            handle: {
              title: "Calendar",
              subtitle: "View schedules and events",
            },
          },
        ],
      },

      {
        path: PATHS.LEAVE_TRACKER,
        element: (
          <PermissionGuard permission="leave_tracker.view">
            <LeaveTrackerLayout />
          </PermissionGuard>
        ),
        handle: { title: "Leave Tracker" },
        children: [
          {
            index: true,
            element: <Navigate to={PATHS.LEAVE_SUMMARY} replace />,
          },
          {
            path: PATHS.LEAVE_SUMMARY,
            element: <LeaveSummary />,
            handle: {
              title: "Leave Summary",
              subtitle: "Overview of leave usage",
            },
          },
          {
            path: PATHS.LEAVE_BALANCE,
            element: <LeaveBalance />,
            handle: {
              title: "Leave Balance",
              subtitle: "Check available leaves",
            },
          },
          {
            path: PATHS.LEAVE_REQUESTS,
            element: <LeaveRequests />,
            handle: {
              title: "Leave Requests",
              subtitle: "Manage leave applications",
            },
          },
          {
            path: PATHS.HOLIDAYS,
            element: <Holidays />,
            handle: {
              title: "Holidays",
              subtitle: "Company holiday calendar",
            },
          },
        ],
      },

      {
        path: PATHS.ROLES,
        element: (
          <PermissionGuard permission="role.view">
            <Roles />
          </PermissionGuard>
        ),
        handle: {
          title: "Roles",
          subtitle: "Manage system roles",
        },
      },
      {
        path: PATHS.ROLE_PERMISSIONS,
        element: (
          <PermissionGuard permission="role_permission.view">
            <RolePermissions />
          </PermissionGuard>
        ),
        handle: {
          title: "Role Permissions",
          subtitle: "Manage system roles and permissions",
        },
      },

      {
        path: PATHS.USERS,
        element: (
          <PermissionGuard permission="user.view">
            <Users />
          </PermissionGuard>
        ),
        handle: {
          title: "Users",
          subtitle: "Manage user accounts",
        },
      },

      {
        path: PATHS.COMPANY_SETUP,
        element: (
          <PermissionGuard permission="company_setup.view">
            <CompanySetupLayout />
          </PermissionGuard>
        ),
        handle: { title: "Company Setup" },
        children: [
          {
            index: true,
            element: <Navigate to={PATHS.COMPANY_PROFILE} replace />,
          },
          {
            path: PATHS.COMPANY_PROFILE,
            element: <CompanyProfile />,
            handle: {
              title: "Company Profile",
              subtitle: "Manage company information",
            },
          },
          {
            path: PATHS.BRANCHES,
            element: <Branches />,
            handle: {
              title: "Branches",
              subtitle: "Manage company branches",
            },
          },
          {
            path: PATHS.BUSINESS_UNITS,
            element: <BusinessUnits />,
            handle: {
              title: "Business Units",
              subtitle: "Manage business units",
            },
          },
          {
            path: PATHS.DEPARTMENTS,
            element: <Departments />,
            handle: {
              title: "Departments",
              subtitle: "Manage company departments",
            },
          },
          {
            path: PATHS.DESIGNATIONS,
            element: <Designations />,
            handle: {
              title: "Designations",
              subtitle: "Manage job titles",
            },
          },
          {
            path: PATHS.COST_CENTERS,
            element: <CostCenters />,
            handle: {
              title: "Cost Centers",
              subtitle: "Manage cost centers",
            },
          },
          {
            path: PATHS.OFFICE_LOCATIONS,
            element: <OfficeLocations />,
            handle: {
              title: "Office Locations",
              subtitle: "Manage office locations",
            },
          },
          {
            path: PATHS.COMPANY_CONFIGURATION,
            element: <Configuration />,
            handle: {
              title: "Configuration",
              subtitle: "Manage company configuration",
            },
          },
        ],
      },

      {
        path: PATHS.ATTENDANCE,
        element: (
          <PermissionGuard permission="attendance.view">
            <Attendance />
          </PermissionGuard>
        ),
        handle: {
          title: "Attendance",
          subtitle: "Track employee attendance",
        },
      },

      {
        path: "/Departments",
        element: (
          <Navigate
            to={`${PATHS.COMPANY_SETUP}/${PATHS.DEPARTMENTS}`}
            replace
          />
        ),
      },
      {
        path: "/Designations",
        element: (
          <Navigate
            to={`${PATHS.COMPANY_SETUP}/${PATHS.DESIGNATIONS}`}
            replace
          />
        ),
      },
      {
        path: "/OfficeLocations",
        element: (
          <Navigate
            to={`${PATHS.COMPANY_SETUP}/${PATHS.OFFICE_LOCATIONS}`}
            replace
          />
        ),
      },

      {
        path: PATHS.EMPLOYEES,
        handle: {
          title: "Employees",
          subtitle: "Manage employee records",
        },
        children: [
          {
            index: true,
            element: (
              <PermissionGuard permission="employee.view">
                <Employees />
              </PermissionGuard>
            ),
            handle: {
              title: "Employees",
              subtitle: "View and manage employees",
            },
          },
          {
            path: "add",
            element: (
              <PermissionGuard permission="employee.create">
                <EmployeeFormPage />
              </PermissionGuard>
            ),
            handle: {
              title: "Add Employee",
              subtitle: "Create a new employee record",
            },
          },
          {
            path: ":id",
            element: (
              <PermissionGuard permission="employee.view">
                <EmployeeFormPage />
              </PermissionGuard>
            ),
            handle: {
              title: "Employee Details",
              subtitle: "View and update employee information",
            },
          },
        ],
      },
      {
        path: PATHS.FORBIDDEN,
        element: <ForbiddenPage />,
        handle: { title: "Forbidden" },
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
    handle: { title: "Not Found" },
  },
];
