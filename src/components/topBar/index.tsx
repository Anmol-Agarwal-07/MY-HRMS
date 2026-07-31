import { useState } from "react";
import {
  Box,
  Stack,
  Typography,
  IconButton,
  useMediaQuery,
  Menu,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useTheme } from "@mui/material/styles";

import UserProfile from "../User";
import { NotificationBell, userImage } from "@/assets";
import AppBreadcrumbs from "../AppBreadCrumbs";
import { useBreadcrumbData } from "@/hooks/breadCrumbs/useBreadCrumbs";
import SearchField from "../SearchField";

const TopBar = () => {
  const { subtitle } = useBreadcrumbData();
  const theme = useTheme();
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const openMenu = (event: React.MouseEvent<HTMLElement>) => {
    setMenuAnchor(event.currentTarget);
  };
  const closeMenu = () => {
    setMenuAnchor(null);
  };
  const [search, setSearch] = useState("");

  return (
    <>
      <Box
        sx={{
          width: "100%",
          px: { xs: 2, sm: 3, md: 4 },
          py: 2,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            overflow: "hidden",
          }}
        >
          <AppBreadcrumbs />
          {subtitle && (
            <Typography
              noWrap
              sx={{
                mt: 0.5,
                color: theme.palette.text.secondary,
                fontSize: 14,
                textOverflow: "ellipsis",
                overflow: "hidden",
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>
        {!isTablet && (
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            sx={{
              flexShrink: 0,
            }}
          >
            <SearchField
              value={search}
              onChange={setSearch}
              sx={{ width: 260 }}
            />
            <NotificationBell count={4} />
            <UserProfile imageUrl={userImage} />
          </Stack>
        )}
        {isTablet && (
          <IconButton onClick={openMenu}>
            <MenuIcon />
          </IconButton>
        )}
      </Box>
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={closeMenu}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        PaperProps={{
          sx: {
            width: 300,
            p: 2,
            mt: 1,
            borderRadius: 2,
            overflow: "visible",
          },
        }}
      >
        <Stack spacing={2}>
          <SearchField value={search} onChange={setSearch} fullWidth />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              cursor: "pointer",
              transition: "0.2s",
              "&:hover": {
                bgcolor: "grey.100",
              },
            }}
          >
            <NotificationBell count={4} />
            <Typography>Notifications</Typography>
          </Box>
          <UserProfile imageUrl={userImage} />
        </Stack>
      </Menu>
    </>
  );
};

export default TopBar;
