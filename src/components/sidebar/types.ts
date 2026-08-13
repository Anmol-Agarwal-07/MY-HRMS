export interface SideMenuItem {
  label: string;
  path: string;
  renderIcon: () => React.ReactNode;
}

export interface SideMenuSection {
  heading: string;
  items: SideMenuItem[];
}
