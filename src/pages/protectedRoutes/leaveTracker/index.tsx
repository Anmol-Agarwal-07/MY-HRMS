import { Outlet } from "react-router-dom";
import LeaveTrackerTabs from "./LeaveTrackerTabs";

const LeaveTrackerLayout = () => {
  return (
    <>
      <LeaveTrackerTabs />
      <Outlet />
    </>
  );
};

export default LeaveTrackerLayout;
