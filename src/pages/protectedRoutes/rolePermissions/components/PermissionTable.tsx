// Third-party libraries
import {
  Box,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

// Types
import type { Role } from "@/types/roles";
import { COLORS } from "@/themes";

export interface AllRolePermissions {
  roleId: string;
  roleName: string;
  permissions: string[];
}

interface Module {
  name: string;
  label: string;
  permissions: readonly string[];
}

interface PermissionTableProps {
  module: Module;
  roles: Role[];
  permissionMap: Record<string, boolean>;
  setPermissionMap: React.Dispatch<
    React.SetStateAction<Record<string, boolean>>
  >;
  readOnly?: boolean;
}

const PermissionTable = ({
  module,
  roles,
  permissionMap,
  setPermissionMap,
  readOnly = false,
}: PermissionTableProps) => {
  const togglePermission = (roleId: string, permission: string) => {
    if (readOnly) return;
    setPermissionMap((prev) => {
      const updated = { ...prev };
      const key = `${roleId}.${module.name}.${permission}`;
      const nextValue = !prev[key];
      updated[key] = nextValue;
      const viewKey = `${roleId}.${module.name}.view`;
      const dependentPermissions = module.permissions.filter(
        (p) => p !== "view",
      );
      if (permission !== "view" && nextValue) {
        updated[viewKey] = true;
      }
      if (permission === "view" && !nextValue) {
        dependentPermissions.forEach((p) => {
          updated[`${roleId}.${module.name}.${p}`] = false;
        });
      }
      return updated;
    });
  };

  const toggleRole = (roleId: string, checked: boolean) => {
    if (readOnly) return;
    setPermissionMap((prev) => {
      const updated = { ...prev };
      module.permissions.forEach((permission) => {
        updated[`${roleId}.${module.name}.${permission}`] = checked;
      });
      return updated;
    });
  };

  const getRoleState = (roleId: string) => {
    const selected = module.permissions.filter((permission) => {
      const key = `${roleId}.${module.name}.${permission}`;
      return permissionMap[key];
    }).length;

    return {
      checked: selected === module.permissions.length,
      indeterminate: selected > 0 && selected < module.permissions.length,
    };
  };

  return (
    <Table>
      <TableHead>
        <TableRow sx={{ background: COLORS.BACKGROUND.HEADER }}>
          <TableCell sx={{ fontWeight: 700, width: 220 }}>Role</TableCell>
          {module.permissions.map((permission) => (
            <TableCell
              key={permission}
              align="center"
              sx={{
                fontWeight: 700,
                textTransform: "capitalize",
              }}
            >
              {permission}
            </TableCell>
          ))}
          <TableCell align="center" sx={{ fontWeight: 700 }}>
            Select All
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {roles.map((role) => {
          const roleState = getRoleState(role.id);
          return (
            <TableRow
              key={role.id}
              hover
              sx={{
                "&:hover": {
                  background: COLORS.BACKGROUND.PAPER,
                },
              }}
            >
              <TableCell>
                <Box display="flex" alignItems="center" gap={1.5}>
                  <Typography fontWeight={500}>{role.name}</Typography>
                </Box>
              </TableCell>
              {module.permissions.map((permission) => {
                const key = `${role.id}.${module.name}.${permission}`;
                return (
                  <TableCell key={key} align="center">
                    <Checkbox
                      checked={permissionMap[key] ?? false}
                      disabled={readOnly}
                      onChange={() => togglePermission(role.id, permission)}
                    />
                  </TableCell>
                );
              })}
              <TableCell align="center">
                <Checkbox
                  checked={roleState.checked}
                  indeterminate={roleState.indeterminate}
                  disabled={readOnly}
                  onChange={(e) => toggleRole(role.id, e.target.checked)}
                />
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default PermissionTable;
