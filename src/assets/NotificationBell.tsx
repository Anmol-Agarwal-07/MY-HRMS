import { Badge, IconButton } from "@mui/material";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import { useTheme } from "@mui/material/styles";
import { COLORS } from "@/themes";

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
        color: COLORS.NOTIFICATION_BELL_ICON.COLOR,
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
            color: COLORS.BACKGROUND.PAPER,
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
