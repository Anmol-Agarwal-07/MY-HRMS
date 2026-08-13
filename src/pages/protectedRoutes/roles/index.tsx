import { useMemo, useState } from "react";
import { Avatar, Stack, Typography } from "@mui/material";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import DataTableContainer from "@/components/pageLayout/DataTableContainer";
import PageCard from "@/components/pageLayout/PageCard";
import PageLayout from "@/components/pageLayout/PageLayout";
import PageToolbar from "@/components/pageLayout/PageToolbar";
import StatusChip from "@/components/StatusChip";

import { getAllRoles } from "@/api/services/roles/rolesApi";
import { useDeleteRole } from "@/hooks/roles/useDeleteRoles";
import { useModulePermissions } from "@/permissions";

import RoleForm from "./components/RoleForm";

import type { Role } from "@/types/roles";
import { getRoleIcon } from "./components/RoleIcons";
import { useDebounce } from "use-debounce";

const Roles = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 500);

  const {
    rows,
    totalCount,
    isFetching,
    loading,
    page,
    rowsPerPage,
    order,
    orderBy,
    setOrder,
    setPage,
    setRowsPerPage,
    setOrderBy,
  } = usePaginatedTable<Role>("roles", getAllRoles, debouncedSearch);

  const { mutate: deleteRole } = useDeleteRole();
  const { canCreate, canUpdate, canDelete } = useModulePermissions("role");

  const [roleLayer, setRoleLayer] = useState<{
    open: boolean;
    data: Role | null;
  }>({
    open: false,
    data: null,
  });

  const columns: Column<Role>[] = useMemo(
    () => [
      {
        id: "name",
        label: "Role Name",
        sortable: true,
        render: (row) => (
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar
              sx={{
                width: 34,
                height: 34,
                bgcolor: "transparent",
                color: "#7C3AED",
              }}
            >
              {getRoleIcon(row.name)}
            </Avatar>
            <Typography fontWeight={500}>{row.name}</Typography>
          </Stack>
        ),
      },
      {
        id: "description",
        label: "Description",
        render: (row) => row.description?.trim() || "-",
      },
      {
        id: "isActive",
        label: "Status",
        align: "center",
        render: (row) => <StatusChip active={row.isActive} />,
      },
      {
        id: "createdAt",
        label: "Created On",
        sortable: true,
        render: (row) =>
          row.createdAt
            ? new Date(row.createdAt).toLocaleDateString("en-IN")
            : "-",
      },
    ],
    [],
  );

  const openRoleForm = (role: Role | null = null) => {
    setRoleLayer({
      open: true,
      data: role,
    });
  };

  const closeRoleForm = () => {
    setRoleLayer({
      open: false,
      data: null,
    });
  };

  const handleDelete = (row: Role) => {
    deleteRole(row.id);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    if (page !== 0) {
      setPage(0);
    }
  };

  return (
    <PageLayout>
      <PageCard>
        <PageToolbar
          search={search}
          onSearchChange={handleSearchChange}
          {...(canCreate
            ? { addLabel: "Add Role", onAdd: () => openRoleForm() }
            : {})}
        />
        <DataTableContainer>
          <DataTable<Role>
            rows={rows}
            columns={columns}
            totalCount={totalCount}
            loading={loading || isFetching}
            page={page}
            rowsPerPage={rowsPerPage}
            order={order}
            orderBy={orderBy}
            onDeleteClick={canDelete ? handleDelete : undefined}
            onRowClick={canUpdate ? openRoleForm : undefined}
            onEditClick={canUpdate ? openRoleForm : undefined}
            onPageChange={setPage}
            onRowsPerPageChange={(value) => {
              setRowsPerPage(value);
              setPage(0);
            }}
            onSort={(property, order) => {
              setOrderBy(property);
              setOrder(order);
              setPage(0);
            }}
          />
        </DataTableContainer>
        {roleLayer.open && (
          <RoleForm
            open={roleLayer.open}
            onClose={closeRoleForm}
            role={roleLayer.data}
          />
        )}
      </PageCard>
    </PageLayout>
  );
};

export default Roles;
