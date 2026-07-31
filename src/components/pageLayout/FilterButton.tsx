import { Box, Typography } from "@mui/material";
import FilterAlt from "@mui/icons-material/FilterAlt";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

interface FilterButtonProps {
  onClick?: () => void;
}

const FilterButton = ({ onClick }: FilterButtonProps) => {
  return (
    <Box
      onClick={onClick}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
        px: 1.5,
        height: 36,
        border: "1px solid #E5E7EB",
        borderRadius: "8px",
        bgcolor: "#fff",
        cursor: "pointer",
        transition: "0.2s",

        "&:hover": {
          borderColor: "#D1D5DB",
          bgcolor: "#FAFAFA",
        },
      }}
    >
      <FilterAlt
        sx={{
          fontSize: 16,
          color: "#6B7280",
        }}
      />

      <Typography
        sx={{
          fontSize: 13,
          fontWeight: 500,
          color: "#374151",
        }}
      >
        Filters
      </Typography>

      <KeyboardArrowDownIcon
        sx={{
          fontSize: 18,
          color: "#6B7280",
        }}
      />
    </Box>
  );
};

export default FilterButton;
