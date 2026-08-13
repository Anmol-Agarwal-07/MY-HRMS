import { PATHS } from "@/routes";
import { COLORS } from "@/themes";
import { Tabs, Tab, Box } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

const tabs = [
  { label: "Company Profile", route: PATHS.COMPANY_PROFILE },
  { label: "Branches", route: PATHS.BRANCHES },
  { label: "Business Units", route: PATHS.BUSINESS_UNITS },
  { label: "Departments", route: PATHS.DEPARTMENTS },
  { label: "Designations", route: PATHS.DESIGNATIONS },
  { label: "Cost Centers", route: PATHS.COST_CENTERS },
  { label: "Office Locations", route: PATHS.OFFICE_LOCATIONS },
  { label: "Configuration", route: PATHS.COMPANY_CONFIGURATION },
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
        onChange={(_, newRoute) =>
          navigate(`${PATHS.COMPANY_SETUP}/${newRoute}`)
        }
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