import { Badge, IconButton } from "@mui/material";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import { useTheme } from "@mui/material/styles";

interface NotificationBellProps {
  count?: number;
}

const NotificationBell = ({ count = 0 }: NotificationBellProps) => {
  const theme = useTheme();

  return (
    <IconButton
      sx={{
        width: 40,
        height: 40,
        color: "#3F3F46",
        "&:hover": {
          bgcolor: "transparent",
        },
      }}
    >
      <Badge
        badgeContent={count}
        overlap="circular"
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        sx={{
          "& .MuiBadge-badge": {
            backgroundColor: theme.palette.primary.main,
            color: "#FFFFFF",
            width: 16,
            height: 16,
            minWidth: 16,
            padding: 0,
            lineHeight: "16px",
            borderRadius: "50%",
            fontSize: "10px",
            fontWeight: 600,
          },
        }}
      >
        <NotificationsOutlinedIcon
          sx={{
            fontSize: 36,
          }}
        />
      </Badge>
    </IconButton>
  );
};

export default NotificationBell;
