import type { ComponentType } from "react";
import { Box, Paper, Typography } from "@mui/material";
import { bgOfficeLandscape, peopleHubLogo } from "@/assets";
import { SHADOWS, COLORS } from "@/themes";

interface PublicFormWrapperProps {
  heading: string;
  subHeading: string;
  FormComponent: ComponentType;
}

const PublicFormWrapper = ({
  heading,
  subHeading,
  FormComponent,
}: PublicFormWrapperProps) => {
  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: {
          xs: "center",
          lg: "flex-end",
        },
        alignItems: "center",
        px: {
          xs: 2,
          sm: 4,
          lg: 5,
        },
        backgroundImage: `url(${bgOfficeLandscape})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        overflow: "hidden",
      }}
    >
      <Paper
        sx={{
          width: 410,
          maxHeight: "90vh",
          borderRadius: 4,
          backgroundColor: "rgba(255,255,255,0.92)",
          boxShadow: SHADOWS.LG,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          p: 4,
        }}
      >
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          gap={2}
          mb={2}
        >
          <Box
            component="img"
            src={peopleHubLogo}
            alt="People Hub Logo"
            sx={{
              width: 60,
              height: 60,
              objectFit: "contain",
            }}
          />

          <Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: COLORS.BRAND.PRIMARY,
                lineHeight: 1.1,
                letterSpacing: 0.5,
              }}
            >
              People Hub
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: COLORS.TEXT.SECONDARY,
                fontWeight: 600,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              By DigiStorm
            </Typography>
          </Box>
        </Box>

        <Typography
          variant="h4"
          textAlign="center"
          fontWeight={700}
          gutterBottom
          sx={{
            color: COLORS.BRAND.PRIMARY,
          }}
        >
          {heading}
        </Typography>

        <Typography
          variant="body2"
          textAlign="center"
          mb={3}
          sx={{
            color: COLORS.TEXT.SECONDARY,
          }}
        >
          {subHeading}
        </Typography>

        <Box
          sx={{
            flex: "1 1 auto",
            overflowY: "auto",
            minHeight: 0,
            pr: 0.5,
          }}
        >
          <FormComponent />
        </Box>
      </Paper>
    </Box>
  );
};

export default PublicFormWrapper;
