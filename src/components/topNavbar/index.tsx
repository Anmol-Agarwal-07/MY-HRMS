import { Tabs, Tab, Box } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { useMemo } from "react";
import { COLORS } from "@/themes";

const homeTabNames = ["Overview", "Dashboard", "Calendar"];
const leaveTrackerTabNames = [
  "LeaveSummary",
  "LeaveRequests",
  "Holidays",
  "LeaveBalance",
];

const TopNavBar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isHome = pathname.startsWith("/Home");

  const tabNames = useMemo(
    () => (isHome ? homeTabNames : leaveTrackerTabNames),
    [isHome],
  );

  // 👇 derive active tab from URL
  const activeTab = useMemo(() => {
    const routeSegment = pathname.split("/")[2];
    const index = tabNames.indexOf(routeSegment);
    return index === -1 ? 0 : index;
  }, [pathname, tabNames]);

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    const basePath = isHome ? "/Home" : "/LeaveTracker";
    navigate(`${basePath}/${tabNames[newValue]}`);
  };

  return (
    <Box
      sx={{
        height: "31px",
        backgroundColor: COLORS.BACKGROUND.PAPER,
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
        display: "flex",
        alignItems: "center",
        px: 2,
      }}
    >
      <Tabs value={activeTab} onChange={handleChange}>
        {tabNames.map((tab) => (
          <Tab key={tab} label={tab} />
        ))}
      </Tabs>
    </Box>
  );
};

export default TopNavBar;
