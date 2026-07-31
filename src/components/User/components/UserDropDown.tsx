import { useState } from "react";
import { useLogout } from "@/hooks/logout/useLogout";
import { userImage } from "@/assets";
import { Typography, Stack, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { PATHS } from "@/routes";
import { useCurrentUser } from "@/hooks/users/useCurrentUser";
import ChangePasswordForm from "@/components/User/components/ChangePasswordForm";
import { COLORS } from "@/themes";

interface InfoRowProps {
  label: string;
  value: string;
}

const { LOGIN } = PATHS;

const InfoRow = ({ label, value }: InfoRowProps) => (
  <Stack spacing={0.25}>
    <Typography fontSize="13px" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="body2">{value}</Typography>
  </Stack>
);

const UserDropDown = () => {
  const { mutate: logout, isPending } = useLogout();
  const navigate = useNavigate();
  const { data: userDetails } = useCurrentUser();

  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

  if (!userDetails) return null;

  const aboutInfo = [
    { label: "Employee ID", value: userDetails?.employeeId || "" },
    { label: "Designation", value: userDetails?.designation || "" },
    { label: "Department", value: userDetails?.department || "" },
    { label: "DOJ", value: userDetails?.dateOfJoining || "" },
    { label: "Shift", value: userDetails?.shift || "" },
    { label: "Location", value: userDetails.address || "" },
  ];

  const handleSignOut = () => {
    logout(void 0, {
      onSuccess: () => {
        navigate(LOGIN);
      },
    });
  };

  return (
    <>
      <Box
        sx={{
          pointerEvents: isChangePasswordOpen ? "none" : "auto",
        }}
      >
        <Stack direction="row" spacing="10px" p="10px" overflow="auto">
          <img src={userImage} alt="user" className="w-20 h-20 rounded-sm" />
          <Stack flex={1}>
            <Typography fontWeight={500}>
              {userDetails.firstName} {userDetails.lastName}
            </Typography>
            <Typography variant="body2">{userDetails.email}</Typography>
            <Typography variant="body2">{userDetails.phone}</Typography>
          </Stack>
          <Stack spacing={1} alignItems="flex-end" alignSelf="flex-end">
            <button
              className="text-primary text-sm font-medium hover:underline"
              onClick={handleSignOut}
              disabled={isPending}
            >
              Sign Out
            </button>
            <button
              className="text-primary text-sm font-medium hover:underline"
              onClick={() => setIsChangePasswordOpen(true)}
            >
              Change Password
            </button>
          </Stack>
        </Stack>

        <Box p="10px" bgcolor={COLORS.BACKGROUND.SURFACE}>
          <Box
            p="10px"
            sx={{ background: COLORS.COMMON.WHITE }}
            borderRadius="5px"
          >
            <Stack spacing="7px">
              <Typography fontSize="16px" fontWeight={500}>
                About
              </Typography>

              <Box
                sx={{
                  maxHeight: "calc(100vh - 300px)",
                  overflowY: "auto",
                  pr: 1,

                  "&::-webkit-scrollbar": {
                    width: "6px",
                  },

                  "&::-webkit-scrollbar-thumb": {
                    backgroundColor: COLORS.BORDER.DEFAULT,
                    borderRadius: "8px",
                  },

                  "&::-webkit-scrollbar-thumb:hover": {
                    backgroundColor: COLORS.BORDER.DARK,
                  },

                  "&::-webkit-scrollbar-track": {
                    backgroundColor: "transparent",
                  },
                }}
              >
                <Stack spacing="7px">
                  {aboutInfo.map((item) => (
                    <InfoRow
                      key={item.label}
                      label={`${item.label}:`}
                      value={item.value}
                    />
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Box>
        </Box>
      </Box>

      <ChangePasswordForm
        open={isChangePasswordOpen}
        setIsChangePasswordOpen={setIsChangePasswordOpen}
      />
    </>
  );
};

export default UserDropDown;
