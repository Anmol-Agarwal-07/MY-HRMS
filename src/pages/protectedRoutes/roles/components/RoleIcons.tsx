// roleIcons.tsx
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import SupervisorAccountOutlinedIcon from "@mui/icons-material/SupervisorAccountOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";

export const getRoleIcon = (roleName: string) => {
  switch (roleName.toLowerCase()) {
    case "admin":
      return <AdminPanelSettingsOutlinedIcon fontSize="medium" />;

    case "manager":
      return <SupervisorAccountOutlinedIcon fontSize="medium" />;

    case "employee":
      return <PersonOutlineOutlinedIcon fontSize="medium" />;

    case "agent":
      return <SupportAgentOutlinedIcon fontSize="medium" />;

    default:
      return <SecurityOutlinedIcon fontSize="medium" />;
  }
};
