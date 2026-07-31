import { useState } from "react";
import { Box, Avatar, Typography, Menu, IconButton } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import UserDropDown from "./components/UserDropDown";
import { useCurrentUser } from "@/hooks/users/useCurrentUser";
import { useTheme } from "@mui/material/styles";
import { useMediaQuery } from "@mui/material";

interface ProfileMenuProps {
  imageUrl: string;
}

const UserProfile = ({ imageUrl }: ProfileMenuProps) => {
  const { data: userDetails } = useCurrentUser();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const theme = useTheme();
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <>
      <Box
        onClick={handleOpen}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          px: 1,
          py: 0.5,
          borderRadius: "999px",
          cursor: "pointer",
          transition: "background-color 0.2s ease",
          "&:hover": {
            bgcolor: "action.hover",
          },
        }}
      >
        <Avatar
          src={imageUrl}
          alt="profile"
          sx={{
            width: 40,
            height: 40,
          }}
        />
        <Typography
          fontWeight={600}
          fontSize={16}
          sx={{
            whiteSpace: "nowrap",
          }}
        >
          {`${userDetails?.firstName ?? ""} ${userDetails?.lastName ?? ""}`}
        </Typography>
        <IconButton
          size="small"
          sx={{
            p: 0.25,
          }}
        >
          <KeyboardArrowDownIcon
            sx={{
              fontSize: 18,
              transition: "transform 0.2s ease",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </IconButton>
      </Box>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={
          isTablet
            ? {
                vertical: "center",
                horizontal: "center",
              }
            : {
                vertical: "bottom",
                horizontal: "right",
              }
        }
        transformOrigin={
          isTablet
            ? {
                vertical: "center",
                horizontal: "center",
              }
            : {
                vertical: "top",
                horizontal: "right",
              }
        }
        slotProps={{
          paper: {
            sx: {
              mt: isTablet ? 0 : 1,
              borderRadius: 2,
              overflow: "hidden",
              boxShadow: "0px 8px 24px rgba(0,0,0,0.12)",
            },
          },
        }}
      >
        <UserDropDown />
      </Menu>
    </>
  );
};

export default UserProfile;
