import { HomeIcon, UmbrellaIcon } from "@/assets";
import { PATHS } from "@/paths";
import {
  AdminPanelSettingsOutlined,
  AccessTimeOutlined,
  AccountCircleOutlined,
  BusinessOutlined,
  PeopleOutline,
  PersonOutline,
} from "@mui/icons-material";
import type { SideMenuSection } from "./types";

export const sideMenuSections: SideMenuSection[] = [
  {
    heading: "General",
    items: [
      {
        name: "dashboard",
        label: "Home",
        path: PATHS.HOME,
        renderIcon: () => (
          <HomeIcon
            fill="currentColor"
            className="transition-all duration-200 w-4 h-4"
          />
        ),
      },
    ],
  },
  {
    heading: "Organization",
    items: [
      {
        name: "company_setup",
        label: "Company Setup",
        path: PATHS.COMPANY_SETUP,
        renderIcon: () => (
          <BusinessOutlined
            fill="currentColor"
            className="transition-all duration-200 w-5 h-5"
          />
        ),
      },
    ],
  },
  {
    heading: "People",
    items: [
      {
        name: "employee",
        label: "Employees",
        path: PATHS.EMPLOYEES,
        renderIcon: () => (
          <PeopleOutline
            fill="currentColor"
            className="transition-all duration-200 w-5 h-5"
          />
        ),
      },
    ],
  },
  {
    heading: "Time & Attendance",
    items: [
      {
        name: "attendance",
        label: "Attendance",
        path: PATHS.ATTENDANCE,
        renderIcon: () => (
          <AccessTimeOutlined
            fill="currentColor"
            className="transition-all duration-200 w-5 h-5"
          />
        ),
      },
    ],
  },
  {
    heading: "Leave",
    items: [
      {
        name: "leave_tracker",
        label: "Leave Tracker",
        path: PATHS.LEAVE_TRACKER,
        renderIcon: () => (
          <UmbrellaIcon
            fill="currentColor"
            className="transition-all duration-200 w-5 h-4"
          />
        ),
      },
    ],
  },
  {
    heading: "Administration",
    items: [
      {
        name: "user",
        label: "Users",
        path: PATHS.USERS,
        renderIcon: () => (
          <PersonOutline
            fill="currentColor"
            className="transition-all duration-200 w-5 h-5"
          />
        ),
      },
      {
        name: "role",
        label: "Roles",
        path: PATHS.ROLES,
        renderIcon: () => (
          <AdminPanelSettingsOutlined
            fill="currentColor"
            className="transition-all duration-200 w-5 h-5"
          />
        ),
      },
      {
        name: "role_permission",
        label: "Role Permissions",
        path: PATHS.ROLE_PERMISSIONS,
        renderIcon: () => (
          <AccountCircleOutlined
            fill="currentColor"
            className="transition-all duration-200 w-4 h-4"
          />
        ),
      },
    ],
  },
];
