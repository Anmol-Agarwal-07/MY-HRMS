import { Box } from "@mui/material";
import type { PropsWithChildren } from "react";

const DataTableContainer = ({ children }: PropsWithChildren) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: 0,
        pt: 2,
      }}
    >
      {children}
    </Box>
  );
};

export default DataTableContainer;
