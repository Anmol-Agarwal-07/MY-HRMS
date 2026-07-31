import type { ReactNode } from "react";
import Sidebar from "../sidebar";
import TopBar from "../topBar";

interface Props {
  children: ReactNode;
}

const DashboardLayout = ({ children }: Props) => {
  return (
    <div className="h-screen w-screen flex overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-0 overflow-auto">
        <TopBar />
        <div className="flex-1 min-h-0 overflow-auto w-full">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
