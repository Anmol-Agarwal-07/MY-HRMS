import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import type { ReactNode } from "react";

interface TabbedPageLayoutProps {
  tabs: ReactNode;
}

const TabbedPageLayout = ({ tabs }: TabbedPageLayoutProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: 0,
        height: "100%",
      }}
    >
      <Box sx={{ flexShrink: 0 }}>{tabs}</Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minHeight: 0,
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default TabbedPageLayout;
