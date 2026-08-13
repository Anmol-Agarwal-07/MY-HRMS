import { sideMenuSections } from "@/components/sidebar/SideMenuItems";
import type { SideMenuSection } from "@/components/sidebar/types";
import { canViewModule } from "./permissionUtils";

export const filterSideMenuSections = (
  permissions: readonly string[] | undefined,
): SideMenuSection[] =>
  sideMenuSections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) =>
        canViewModule(permissions, item.name),
      ),
    }))
    .filter((section) => section.items.length > 0);

export const getFirstAccessiblePath = (
  permissions: readonly string[] | undefined,
): string | null => {
  const sections = filterSideMenuSections(permissions);
  return sections[0]?.items[0]?.path ?? null;
};
