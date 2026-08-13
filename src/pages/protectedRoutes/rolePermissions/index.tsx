// React
import { useEffect, useMemo, useState } from "react";

// Third-party libraries
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MenuIcon from "@mui/icons-material/Menu";
import SaveIcon from "@mui/icons-material/Save";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Divider,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Paper,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

// Components
import SearchField from "@/components/SearchField";
import PageLayout from "@/components/pageLayout/PageLayout";
import PermissionTable, {
  type AllRolePermissions,
} from "./components/PermissionTable";

// Hooks
import { useBulkSaveRolePermissions } from "@/hooks/rolePermissions/useBulkSaveRolePermissions";
import { useGetRolePermissions } from "@/hooks/rolePermissions/useGetRolePermissions";
import { useGetRoles } from "@/hooks/roles/useGetRoles";
import { Permission, useModulePermissions } from "@/permissions";

// Local
import { modules } from "./constants";
import { COLORS } from "@/themes";

const createPermissionMap = (
  allPermissions: AllRolePermissions[],
): Record<string, boolean> => {
  const map: Record<string, boolean> = {};

  allPermissions.forEach((rolePermission) => {
    rolePermission.permissions.forEach((permission) => {
      map[`${rolePermission.roleId}.${permission}`] = true;
    });
  });

  return map;
};

const getPermissionsForRole = (
  map: Record<string, boolean>,
  roleId: string,
) => {
  return Object.entries(map)
    .filter(([key, enabled]) => enabled && key.startsWith(`${roleId}.`))
    .map(([key]) => key.replace(`${roleId}.`, ""))
    .sort();
};

const RolePermissions = () => {
  const [expanded, setExpanded] = useState<string>("");
  const { data: rolesData } = useGetRoles();
  const { data: allRolePermissions } = useGetRolePermissions(
    rolesData,
    rolesData && rolesData.length > 0,
  );
  const [permissionMap, setPermissionMap] = useState<Record<string, boolean>>(
    {},
  );
  const [initialPermissionMap, setInitialPermissionMap] = useState<
    Record<string, boolean>
  >({});
  const [search, setSearch] = useState("");
  const theme = useTheme();
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));
  const { mutate: bulkSaveRolePermissions, isPending } =
    useBulkSaveRolePermissions();
  const { canUpdate } = useModulePermissions("role_permission");
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const hasChanges = useMemo(() => {
    if (!rolesData?.length) return false;

    return rolesData.some((role) => {
      const currentPermissions = getPermissionsForRole(permissionMap, role.id);
      const initialPermissions = getPermissionsForRole(
        initialPermissionMap,
        role.id,
      );
      return (
        currentPermissions.length !== initialPermissions.length ||
        currentPermissions.some(
          (permission, index) => permission !== initialPermissions[index],
        )
      );
    });
  }, [rolesData, permissionMap, initialPermissionMap]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnchorEl(null);
  }, [isTablet]);

  useEffect(() => {
    if (!allRolePermissions?.length) return;
    const map = createPermissionMap(allRolePermissions);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPermissionMap(map);
    setInitialPermissionMap(map);
  }, [allRolePermissions]);

  const handleAccordion =
    (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : "");
    };

  const buildPayload = () => {
    return (rolesData ?? []).reduce<
      {
        roleId: string;
        permissions: string[];
      }[]
    >((acc, role) => {
      const currentPermissions = getPermissionsForRole(permissionMap, role.id);
      const initialPermissions = getPermissionsForRole(
        initialPermissionMap,
        role.id,
      );
      const changed =
        currentPermissions.length !== initialPermissions.length ||
        currentPermissions.some(
          (permission, index) => permission !== initialPermissions[index],
        );
      if (changed) {
        acc.push({
          roleId: role.id,
          permissions: currentPermissions,
        });
      }
      return acc;
    }, []);
  };

  const handleSave = () => {
    const payload = buildPayload();
    if (!payload.length) return;
    bulkSaveRolePermissions(payload, {
      onSuccess: () => {
        setInitialPermissionMap(permissionMap);
      },
    });
  };

  return (
    <PageLayout>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minHeight: 0,
          background: COLORS.BACKGROUND.PAPER,
          borderRadius: "16px",
          boxShadow: "0px 2px 12px rgba(0,0,0,0.03)",
          overflow: "hidden",
        }}
      >
        <Box
          display="flex"
          justifyContent="flex-end"
          alignItems="center"
          px={3}
          py={2.5}
          sx={{ flexShrink: 0 }}
        >
          {!isTablet ? (
            <Box display="flex" gap={2} alignItems="center">
              <SearchField
                value={search}
                onChange={setSearch}
                placeholder="Search modules..."
                sx={{
                  width: 280,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                  },
                }}
              />
              <Permission permission="role_permission.update">
                <Button
                  variant="contained"
                  onClick={handleSave}
                  disabled={isPending || !hasChanges}
                  sx={{ width: "auto" }}
                >
                  {isPending ? "Saving..." : "Save Changes"}
                </Button>
              </Permission>
            </Box>
          ) : (
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <MenuIcon />
            </IconButton>
          )}
        </Box>
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            overflowY: "auto",
            p: 3,
            "&::-webkit-scrollbar": {
              width: 8,
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: COLORS.ROLE_PERMISSION_ACCORDION.SCROLLBAR_THUMB,
              borderRadius: 10,
            },
            "&::-webkit-scrollbar-track": {
              backgroundColor: COLORS.ROLE_PERMISSION_ACCORDION.SCROLLBAR_TRACK,
            },
          }}
        >
          {modules
            .filter((module) =>
              module.label.toLowerCase().includes(search.toLowerCase()),
            )
            .map((module) => (
              <Accordion
                key={module.name}
                expanded={expanded === module.name}
                onChange={handleAccordion(module.name)}
                disableGutters
                elevation={0}
                sx={{
                  mb: 2,
                  border: `1px solid ${COLORS.ROLE_PERMISSION_ACCORDION.BORDER}`,
                  borderRadius: "16px !important",
                  overflow: "hidden",
                  boxShadow: "0 1px 4px rgba(0,0,0,.04)",

                  "&:before": {
                    display: "none",
                  },

                  "&.Mui-expanded": {
                    margin: 0,
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  sx={{
                    minHeight: 78,
                    px: 3,
                    background:
                      COLORS.ROLE_PERMISSION_ACCORDION.SUMMARY_BACKGROUND,
                    borderBottom:
                      expanded === module.name
                        ? `1px solid ${COLORS.ROLE_PERMISSION_ACCORDION.BORDER}`
                        : "none",

                    "& .MuiAccordionSummary-content": {
                      margin: "16px 0",
                    },
                  }}
                >
                  <Box>
                    <Typography fontWeight={700} fontSize={18}>
                      {module.label}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Manage {module.label.toLowerCase()} permissions
                    </Typography>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 0 }}>
                  <Paper elevation={0} square>
                    <PermissionTable
                      module={module}
                      roles={rolesData ?? []}
                      permissionMap={permissionMap}
                      setPermissionMap={setPermissionMap}
                      readOnly={!canUpdate}
                    />
                  </Paper>
                </AccordionDetails>
              </Accordion>
            ))}
        </Box>
      </Box>
      <Menu
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              p: 2,
              mt: 1,
              borderRadius: 2,
            },
          },
        }}
      >
        <SearchField
          value={search}
          onChange={setSearch}
          placeholder="Search modules..."
          fullWidth
          onKeyDown={(e) => e.stopPropagation()}
        />
        <Divider sx={{ my: 2 }} />
        <Permission permission="role_permission.update">
          <MenuItem
            onClick={() => {
              setAnchorEl(null);
              handleSave();
            }}
            disabled={isPending || !hasChanges}
          >
            <ListItemIcon>
              <SaveIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>
              {isPending ? "Saving..." : "Save Changes"}
            </ListItemText>
          </MenuItem>
        </Permission>
      </Menu>
    </PageLayout>
  );
};

export default RolePermissions;
