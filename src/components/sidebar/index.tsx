import { useMemo, useState } from "react";
import { peopleHubLogo } from "@/assets";
import { NavLink } from "react-router-dom";
import { ArrowForwardIos, ArrowBackIosNew } from "@mui/icons-material";
import { Typography, Box, IconButton, Tooltip } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { filterSideMenuSections } from "@/permissions/sideMenuPermissions";
import { usePermissions } from "@/permissions/usePermissions";
import { COLORS, SHADOWS } from "@/themes";
import type { SideMenuItem } from "./types";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(true);
  const { permissions } = usePermissions();
  const visibleSections = useMemo(
    () => filterSideMenuSections(permissions),
    [permissions],
  );

  const renderMenuItem = (item: SideMenuItem) => {
    const content = (
      <Box
        key={item.label}
        component={NavLink}
        to={item.path}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          gap: 1.75,
          px: collapsed ? 0 : 2,
          py: 1.6,
          minHeight: 52,
          borderRadius: "10px",
          color: "text.secondary",
          textDecoration: "none",
          position: "relative",
          transition: ".25s",

          "& svg": {
            fontSize: 20,
            color: COLORS.SIDEBAR.ITEM_ICON,
            transition: ".25s",
          },

          "&.active": {
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
            color: "primary.main",

            "& svg": {
              color: "primary.main",
            },

            "&::before": {
              content: '""',
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: 3,
              borderRadius: "0 3px 3px 0",
              bgcolor: "primary.main",
            },
          },

          "&:hover": {
            bgcolor: COLORS.SIDEBAR.ITEM_HOVER,

            "& svg": {
              color: "primary.main",
            },
          },
        }}
      >
        {item.renderIcon()}
        {!collapsed && (
          <Box
            component="span"
            sx={{
              whiteSpace: "nowrap",
              fontWeight: 500,
              fontSize: 14,
            }}
          >
            {item.label}
          </Box>
        )}
      </Box>
    );

    return collapsed ? (
      <Tooltip
        key={item.label}
        title={item.label}
        placement="right"
        slotProps={{
          popper: {
            modifiers: [
              {
                name: "offset",
                options: {
                  offset: [0, -15],
                },
              },
            ],
          },
        }}
      >
        {content}
      </Tooltip>
    ) : (
      content
    );
  };

  return (
    <Box
      sx={{
        minWidth: collapsed ? 80 : 240,
        bgcolor: COLORS.SIDEBAR.BACKGROUND,
        height: "100%",
        borderRight: `1px solid ${COLORS.SIDEBAR.BORDER}`,
        boxShadow: SHADOWS.SM,
        transition: "all .3s ease",
      }}
    >
      <Box display="flex" flexDirection="column" height="100%">
        <Box
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "flex-start",
            px: 2.5,
            py: 2.5,
            borderBottom: `1px solid ${COLORS.SIDEBAR.HEADER_BORDER}`,
            bgcolor: COLORS.SIDEBAR.BACKGROUND,
          }}
        >
          <Box
            display="flex"
            gap={1}
            alignItems="center"
            justifyContent="center"
          >
            <Box
              component="img"
              src={peopleHubLogo}
              alt="People Hub Logo"
              sx={{
                width: 36,
                height: 36,
              }}
            />
            {!collapsed && (
              <Typography
                sx={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: "primary.main",
                  letterSpacing: ".2px",
                }}
              >
                People Hub
              </Typography>
            )}
          </Box>
          <IconButton
            onClick={() => setCollapsed(!collapsed)}
            sx={{
              position: "absolute",
              right: -14,
              top: "50%",
              transform: "translateY(-50%)",
              width: 28,
              height: 28,
              bgcolor: COLORS.SIDEBAR.BACKGROUND,
              color: "text.secondary",
              border: `1px solid ${COLORS.SIDEBAR.TOGGLE_BORDER}`,
              boxShadow: SHADOWS.MD,
              "&:hover": {
                bgcolor: COLORS.SIDEBAR.BACKGROUND,
              },
            }}
          >
            {collapsed ? (
              <ArrowForwardIos sx={{ fontSize: 14 }} />
            ) : (
              <ArrowBackIosNew sx={{ fontSize: 14 }} />
            )}
          </IconButton>
        </Box>
        <Box
          display="flex"
          flexDirection="column"
          flex={1}
          overflow="auto"
          sx={{
            px: 1.5,
            py: 2,
            gap: 0.25,
          }}
        >
          {visibleSections.map((section, sectionIndex) => (
            <Box key={section.heading}>
              {!collapsed ? (
                <Typography
                  sx={{
                    px: 2,
                    pt: sectionIndex === 0 ? 0 : 1.5,
                    pb: 0.75,
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: "text.disabled",
                    textTransform: "uppercase",
                  }}
                >
                  {section.heading}
                </Typography>
              ) : (
                sectionIndex > 0 && (
                  <Box
                    sx={{
                      mx: 1,
                      my: 1,
                      borderTop: `1px solid ${COLORS.SIDEBAR.BORDER}`,
                    }}
                  />
                )
              )}
              {section.items.map((item) => renderMenuItem(item))}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Sidebar;
