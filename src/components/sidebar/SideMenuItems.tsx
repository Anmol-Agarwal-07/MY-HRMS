import { HomeIcon, UmbrellaIcon } from "@/assets";
import { PATHS } from "@/routes";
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
