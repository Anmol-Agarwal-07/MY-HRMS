import { useEffect, useState } from "react";
import {
  Box,
  Divider,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

import MenuIcon from "@mui/icons-material/Menu";
import Add from "@mui/icons-material/Add";

import Button from "@/components/Button";
import SearchField from "@/components/SearchField";
import FilterButton from "./FilterButton";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;

  addLabel?: string;
  onAdd?: () => void;

  onFilterClick?: () => void;
}

const PageToolbar = ({
  search,
  onSearchChange,
  addLabel,
  onAdd,
  onFilterClick,
}: Props) => {
  const theme = useTheme();
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnchorEl(null);
    onSearchChange("");
  }, [isTablet]);

  return (
    <>
      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ flexShrink: 0 }}>
        <FilterButton onClick={onFilterClick} />

        {!isTablet ? (
          <Box display="flex" gap={1.5} alignItems="center">
            <SearchField
              value={search}
              onChange={onSearchChange}
              sx={{ width: 260 }}
            />

            {onAdd && addLabel ? (
              <Button startIcon={<Add />} onClick={onAdd} sx={{ width: "auto" }}>
                {addLabel}
              </Button>
            ) : null}
          </Box>
        ) : (
          <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
            <MenuIcon />
          </IconButton>
        )}
      </Box>

      <Menu
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              p: 2,
              mt: 1,
              borderRadius: 2,
            },
          },
        }}
      >
        <SearchField
          value={search}
          onChange={onSearchChange}
          fullWidth
          onKeyDown={(e) => e.stopPropagation()}
        />
        <Divider sx={{ my: 2 }} />
        {onAdd && addLabel ? (
          <MenuItem
            onClick={() => {
              setAnchorEl(null);
              onAdd();
            }}
          >
            <ListItemIcon>
              <Add fontSize="small" />
            </ListItemIcon>

            <ListItemText>{addLabel}</ListItemText>
          </MenuItem>
        ) : null}
      </Menu>
    </>
  );
};

export default PageToolbar;
