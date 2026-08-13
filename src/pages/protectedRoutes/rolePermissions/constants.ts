import { sideMenuSections } from "@/components/sidebar/SideMenuItems";

export const CRUD_PERMISSIONS = ["create", "view", "update", "delete"] as const;

export const modules = sideMenuSections.flatMap((section) =>
  section.items.map((item) => ({
    name: item.name,
    label: item.label,
    permissions:
      item.name === "dashboard" || item.name === "leave_tracker"
        ? ["view"]
        : [...CRUD_PERMISSIONS],
  })),
);