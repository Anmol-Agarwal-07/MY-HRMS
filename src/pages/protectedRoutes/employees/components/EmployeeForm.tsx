import { useEffect, useMemo } from "react";

// Third-party libraries
import { Box, Paper, Tab, Tabs } from "@mui/material";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

// Local
import { steps } from "./steps";
import { COLORS } from "@/themes";

const EmployeeForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab");

  useEffect(() => {
    if (!tab || !steps.some((step) => step.key === tab)) {
      navigate(
        {
          search: `?tab=${steps[0].key}`,
        },
        { replace: true },
      );
    }
  }, [tab, navigate]);

  const activeTab = useMemo(() => {
    const index = steps.findIndex((step) => step.key === tab);
    return index >= 0 ? index : 0;
  }, [tab]);

  const ActiveComponent = steps[activeTab].component;

  const changeTab = (index: number) => {
    navigate(
      {
        search: `?tab=${steps[index].key}`,
      },
      { replace: true },
    );
  };

  const onNext = () => {
    if (activeTab < steps.length - 1) {
      changeTab(activeTab + 1);
    }
  };

  const onBack = () => {
    if (activeTab > 0) {
      changeTab(activeTab - 1);
    }
  };

  const isLastStep = activeTab === steps.length - 1;

  return (
    <Box
      sx={{
        backgroundColor: COLORS.BACKGROUND.SURFACE,
        py: 4,
        height: "100%",
      }}
    >
      <Box
        sx={{
          mx: "auto",
          px: 2,
        }}
      >
        <Tabs
          value={activeTab}
          onChange={(_, value) => changeTab(value)}
          centered
          sx={{
            mb: 4,
            minHeight: "auto",
            "& .MuiTabs-indicator": {
              display: "none",
            },
          }}
        >
          {steps.map((step, index) => {
            const isActive = activeTab === index;
            const isDisabled = !id && index !== 0;

            return (
              <Tab
                key={step.key}
                disabled={isDisabled}
                label={
                  <Box
                    display="flex"
                    alignItems="center"
                    gap={1.2}
                    px={2.2}
                    py={1}
                    borderRadius="999px"
                    sx={{
                      backgroundColor: isActive
                        ? "rgba(25,118,210,0.08)"
                        : "transparent",
                      border: "1px solid",
                      borderColor: isActive
                        ? COLORS.BRAND.PRIMARY
                        : COLORS.BORDER.DEFAULT,
                      color: isActive
                        ? COLORS.BRAND.PRIMARY
                        : COLORS.TEXT.SECONDARY,
                      transition: "all 0.25s ease",
                    }}
                  >
                    <Box
                      width={22}
                      height={22}
                      borderRadius="50%"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      fontSize={12}
                      fontWeight={600}
                      sx={{
                        backgroundColor: isActive
                          ? COLORS.BRAND.PRIMARY
                          : COLORS.BORDER.DEFAULT,
                        color: isActive
                          ? COLORS.COMMON.WHITE
                          : COLORS.TEXT.SECONDARY,
                      }}
                    >
                      {index + 1}
                    </Box>

                    {step.label}
                  </Box>
                }
                sx={{
                  textTransform: "none",
                  minHeight: "auto",
                  p: 0.5,
                }}
              />
            );
          })}
        </Tabs>

        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: "16px",
            border: "1px solid",
            borderColor: COLORS.BORDER.LIGHT,
            backgroundColor: COLORS.COMMON.WHITE,
            boxShadow: "0 8px 24px rgba(0,0,0,0.04)",
            maxHeight: "calc(100vh - 200px)",
            overflowY: "auto",
          }}
        >
          <ActiveComponent
            onNext={onNext}
            onBack={onBack}
            isLastStep={isLastStep}
          />
        </Paper>
      </Box>
    </Box>
  );
};

export default EmployeeForm;
