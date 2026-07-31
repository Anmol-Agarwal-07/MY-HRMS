import { Box, Typography } from "@mui/material";
import FilterAlt from "@mui/icons-material/FilterAlt";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { COLORS } from "@/themes";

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
        border: `1px solid ${COLORS.BORDER.LIGHT}`,
        borderRadius: "8px",
        bgcolor: COLORS.COMMON.WHITE,
        cursor: "pointer",
        transition: "0.2s",

        "&:hover": {
          borderColor: COLORS.BORDER.DEFAULT,
          bgcolor: COLORS.BACKGROUND.HEADER,
        },
      }}
    >
      <FilterAlt
        sx={{
          fontSize: 16,
          color: COLORS.TEXT.SECONDARY,
        }}
      />

      <Typography
        sx={{
          fontSize: 13,
          fontWeight: 500,
          color: COLORS.TEXT.PRIMARY,
        }}
      >
        Filters
      </Typography>

      <KeyboardArrowDownIcon
        sx={{
          fontSize: 18,
          color: COLORS.TEXT.SECONDARY,
        }}
      />
    </Box>
  );
};

export default FilterButton;
