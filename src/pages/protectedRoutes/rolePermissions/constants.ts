export const CRUD_PERMISSIONS = ["create", "view", "update", "delete"] as const;

export const modules = [
  {
    name: "dashboard",
    label: "Dashboard",
    permissions: ["view"],
  },
  {
    name: "leave_tracker",
    label: "Leave Tracker",
    permissions: ["view"],
  },
  {
    name: "role",
    label: "Roles",
    permissions: [...CRUD_PERMISSIONS],
  },
  {
    name: "user",
    label: "Users",
    permissions: [...CRUD_PERMISSIONS],
  },
  {
    name: "employee",
    label: "Employees",
    permissions: [...CRUD_PERMISSIONS],
  },
  {
    name: "department",
    label: "Departments",
    permissions: [...CRUD_PERMISSIONS],
  },
  {
    name: "designation",
    label: "Designations",
    permissions: [...CRUD_PERMISSIONS],
  },
  {
    name: "office_location",
    label: "Office Locations",
    permissions: [...CRUD_PERMISSIONS],
  },
] as const;
