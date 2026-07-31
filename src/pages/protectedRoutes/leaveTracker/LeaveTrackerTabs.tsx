import { COLORS } from "@/themes";
import { Tabs, Tab, Box } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

const tabs = [
  { label: "Leave Summary", route: "LeaveSummary" },
  { label: "Leave Balance", route: "LeaveBalance" },
  { label: "Leave Requests", route: "LeaveRequests" },
  { label: "Holidays", route: "Holidays" },
];

const LeaveTrackerTabs = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const currentRoute = pathname.split("/")[2] ?? tabs[0].route;

  return (
    <Box
      sx={{
        height: 31,
        bgcolor: COLORS.BACKGROUND.PAPER,
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
        display: "flex",
        alignItems: "center",
        px: 2,
      }}
    >
      <Tabs
        value={currentRoute}
        onChange={(_, newRoute) => navigate(`/LeaveTracker/${newRoute}`)}
        sx={{
          "& .MuiTabs-flexContainer": {
            gap: "50px",
            overflowX: "auto",
          },
        }}
      >
        {tabs.map((tab) => (
          <Tab key={tab.route} label={tab.label} value={tab.route} />
        ))}
      </Tabs>
    </Box>
  );
};

export default LeaveTrackerTabs;
