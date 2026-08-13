import { Box } from "@mui/material";
import type { PropsWithChildren } from "react";
import type { SxProps, Theme } from "@mui/material";

interface PageLayoutProps extends PropsWithChildren {
  sx?: SxProps<Theme>;
}

const PageLayout = ({ children, sx }: PageLayoutProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: 0,
        height: "100%",
        px: 4,
        py: 2,
        ...sx,
      }}
    >
      {children}
    </Box>
  );
};

export default PageLayout;
