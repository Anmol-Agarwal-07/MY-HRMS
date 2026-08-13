import TabbedPageLayout from "@/components/pageLayout/TabbedPageLayout";
import LeaveTrackerTabs from "./LeaveTrackerTabs";

const LeaveTrackerLayout = () => {
  return <TabbedPageLayout tabs={<LeaveTrackerTabs />} />;
};

export default LeaveTrackerLayout;
