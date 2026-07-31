import { COLORS } from "@/themes";
import { Tabs, Tab, Box } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

const tabs = [
  { label: "Overview", route: "Overview" },
  { label: "Dashboard", route: "Dashboard" },
  { label: "Calendar", route: "Calendar" },
];

const HomeTabs = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const currentRoute = pathname.split("/")[2] ?? tabs[0].route;

  return (
    <Box
      sx={{
        height: 31,
        backgroundColor: COLORS.BACKGROUND.PAPER,
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
        display: "flex",
        alignItems: "center",
        px: 2,
      }}
    >
      <Tabs
        value={currentRoute}
        onChange={(_, newRoute) => navigate(`/Home/${newRoute}`)}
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

export default HomeTabs;
