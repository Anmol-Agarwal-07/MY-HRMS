import { COLORS } from "@/themes";
import { Box } from "@mui/material";
import type { PropsWithChildren } from "react";

const PageCard = ({ children }: PropsWithChildren) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: 0,
        background: COLORS.BACKGROUND.PAPER,
        p: 3,
        borderRadius: "12px",
        boxShadow: "0px 2px 12px rgba(0,0,0,0.03)",
      }}
    >
      {children}
    </Box>
  );
};

export default PageCard;
