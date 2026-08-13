import { COLORS } from "@/themes";
import { Tabs, Tab, Box } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

const tabs = [
  { label: "Company Profile", route: "CompanyProfile" },
  { label: "Branches", route: "Branches" },
  { label: "Business Units", route: "BusinessUnits" },
  { label: "Cost Centers", route: "CostCenters" },
  { label: "Configuration", route: "Configuration" },
];

const CompanySetupTabs = () => {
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
        onChange={(_, newRoute) => navigate(`/CompanySetup/${newRoute}`)}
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

export default CompanySetupTabs;