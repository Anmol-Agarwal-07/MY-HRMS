import { Box, Typography } from "@mui/material";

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
      bgcolor: active ? "#EAF8F0" : "#FCECEC",
      border: `1px solid ${active ? "#D4F1DF" : "#F6D1D1"}`,
      width: "fit-content",
    }}
  >
    <Box
      sx={{
        width: 6,
        height: 6,
        borderRadius: "50%",
        bgcolor: active ? "#22C55E" : "#EF4444",
      }}
    />
    <Typography
      sx={{
        fontSize: 12,
        fontWeight: 500,
        color: active ? "#16A34A" : "#D32F2F",
        lineHeight: 1,
      }}
    >
      {active ? "Active" : "Inactive"}
    </Typography>
  </Box>
);

export default StatusChip;
