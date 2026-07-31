import { lazy } from "react";
import { Navigate, type RouteObject } from "react-router-dom";

// Root Redirect
const RootRedirect = lazy(() => import("@/RootRedirect"));

// Not Found
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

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

// Layouts
const PublicLayout = lazy(() => import("@/pages/publicRoutes"));
const PrivateLayout = lazy(() => import("@/pages/protectedRoutes"));

// Paths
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

  DEPARTMENTS: "/Departments",
  DESIGNATIONS: "/Designations",
  OFFICE_LOCATIONS: "/OfficeLocations",
};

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
        element: <HomeLayout />,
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
        element: <LeaveTrackerLayout />,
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
        element: <Roles />,
        handle: {
          title: "Roles",
          subtitle: "Manage system roles",
        },
      },
      {
        path: PATHS.ROLE_PERMISSIONS,
        element: <RolePermissions />,
        handle: {
          title: "Role Permissions",
          subtitle: "Manage system roles and permissions",
        },
      },

      {
        path: PATHS.USERS,
        element: <Users />,
        handle: {
          title: "Users",
          subtitle: "Manage user accounts",
        },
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
            element: <Employees />,
            handle: {
              title: "Employees",
              subtitle: "View and manage employees",
            },
          },
          {
            path: "add",
            element: <EmployeeFormPage />,
            handle: {
              title: "Add Employee",
              subtitle: "Create a new employee record",
            },
          },
          {
            path: ":id",
            element: <EmployeeFormPage />,
            handle: {
              title: "Employee Details",
              subtitle: "View and update employee information",
            },
          },
        ],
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
        path: PATHS.DEPARTMENTS,
        element: <Departments />,
        handle: {
          title: "Departments",
          subtitle: "Manage company departments",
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
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
    handle: { title: "Not Found" },
  },
];
