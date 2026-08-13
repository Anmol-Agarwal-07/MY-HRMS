export interface SideMenuItem {
  name:string;
  label: string;
  path: string;
  renderIcon: () => React.ReactNode;
}

export interface SideMenuSection {
  heading: string;
  items: SideMenuItem[];
}
