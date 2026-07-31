import { useState } from "react";
import { favIcon } from "@/assets";
import { NavLink } from "react-router-dom";
import { ArrowForwardIos, ArrowBackIosNew } from "@mui/icons-material";
import { Typography, Box, IconButton, Tooltip } from "@mui/material";
import { sideMenuItems } from "./SideMenuItems";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <Box
      sx={{
        minWidth: collapsed ? 80 : 240,
        bgcolor: "#FFFFFF",
        height: "100%",
        borderRight: "1px solid #F0F0F0",
        boxShadow: "0px 4px 20px rgba(0,0,0,0.04)",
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
            borderBottom: "1px solid #F4F4F4",
            bgcolor: "#fff",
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
              src={favIcon}
              alt="fav-icon"
              sx={{ width: 32, height: 32 }}
            />
            {!collapsed && (
              <Typography
                sx={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#E9272F",
                  letterSpacing: ".2px",
                }}
              >
                SpiceJet-HRMS
              </Typography>
            )}
          </Box>

          <IconButton
            onClick={() => setCollapsed(!collapsed)}
            sx={{
              position: "absolute",
              right: -12,
              top: "50%",
              transform: "translateY(-50%)",
              width: 28,
              height: 28,
              bgcolor: "#fff",
              color: "#666",
              border: "1px solid #ECECEC",
              boxShadow: "0 4px 10px rgba(0,0,0,.08)",
              "&:hover": {
                bgcolor: "#fff",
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
          {sideMenuItems.map((item) => {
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
                  py: 1.6, // was 1.25
                  minHeight: 52,
                  borderRadius: "10px",
                  color: "#6B7280",
                  textDecoration: "none",
                  position: "relative",
                  transition: ".25s",

                  "& svg": {
                    fontSize: 20,
                    color: "#8A8A8A",
                    transition: ".25s",
                  },

                  "&.active": {
                    bgcolor: "#FFF3F4",
                    color: "#E9272F",

                    "& svg": {
                      color: "#E9272F",
                    },

                    "&::before": {
                      content: '""',
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: 3,
                      borderRadius: "0 3px 3px 0",
                      bgcolor: "#E9272F",
                    },
                  },

                  "&:hover": {
                    bgcolor: "#FAFAFA",

                    "& svg": {
                      color: "#E9272F",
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
                PopperProps={{
                  modifiers: [
                    {
                      name: "offset",
                      options: {
                        offset: [0, -15], // Moves it 20px further away from the anchor
                      },
                    },
                  ],
                }}
              >
                {content}
              </Tooltip>
            ) : (
              content
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};

export default Sidebar;
