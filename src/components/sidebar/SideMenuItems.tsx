import { HomeIcon, UmbrellaIcon } from "@/assets";
import { PATHS } from "@/routes";
import {
  AdminPanelSettingsOutlined,
  ApartmentOutlined,
  BadgeOutlined,
  LocationCity,
  PeopleOutline,
  PersonOutline,
  AccountCircleOutlined,
  BusinessOutlined,
} from "@mui/icons-material";
import type { SideMenuItems } from "./types";

export const sideMenuItems: SideMenuItems[] = [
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
    label: "Company Setup",
    path: PATHS.COMPANY_SETUP,
    renderIcon: () => (
      <BusinessOutlined
        fill="currentColor"
        className="transition-all duration-200 w-5 h-5"
      />
    ),
  },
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
  {
    label: "Departments",
    path: PATHS.DEPARTMENTS,
    renderIcon: () => (
      <ApartmentOutlined
        fill="currentColor"
        className="transition-all duration-200 w-5 h-5"
      />
    ),
  },
  {
    label: "Designations",
    path: PATHS.DESIGNATIONS,
    renderIcon: () => (
      <BadgeOutlined
        fill="currentColor"
        className="transition-all duration-200 w-5 h-5"
      />
    ),
  },
  {
    label: "Office Locations",
    path: PATHS.OFFICE_LOCATIONS,
    renderIcon: () => (
      <LocationCity
        fill="currentColor"
        className="transition-all duration-200 w-5 h-5"
      />
    ),
  },
];
