import { Box, Typography } from "@mui/material";
import { COLORS } from "@/themes";

interface StatusChipProps {
  active: boolean;
}

const StatusChip = ({ active }: StatusChipProps) => (
  <Box
    sx={{
      display: "inline-flex",
      alignItems: "center",
      gap: 0.6,
      p: 1,
      borderRadius: "6px",
      bgcolor: active ? COLORS.STATUS.SUCCESS_BG : COLORS.STATUS.ERROR_BG,
      border: `1px solid ${
        active ? COLORS.STATUS.SUCCESS_BG : COLORS.STATUS.ERROR_BG
      }`,
      width: "fit-content",
    }}
  >
    <Box
      sx={{
        width: 6,
        height: 6,
        borderRadius: "50%",
        bgcolor: active ? COLORS.STATUS.SUCCESS : COLORS.STATUS.ERROR,
      }}
    />

    <Typography
      sx={{
        fontSize: 12,
        fontWeight: 500,
        color: active ? COLORS.STATUS.SUCCESS : COLORS.STATUS.ERROR,
        lineHeight: 1,
      }}
    >
      {active ? "Active" : "Inactive"}
    </Typography>
  </Box>
);

export default StatusChip;
