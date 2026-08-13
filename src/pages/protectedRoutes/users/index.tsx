import { useMemo, useState } from "react";
import { Typography } from "@mui/material";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import DataTableContainer from "@/components/pageLayout/DataTableContainer";
import PageCard from "@/components/pageLayout/PageCard";
import PageLayout from "@/components/pageLayout/PageLayout";
import PageToolbar from "@/components/pageLayout/PageToolbar";
import StatusChip from "@/components/StatusChip";

import { getAllUsers } from "@/api/services/users/userApi";
import { useDeleteUser } from "@/hooks/users/useDeleteUser";
import { useModulePermissions } from "@/permissions";

import UserForm from "./components/UserForm";

import type { User } from "@/types/users";
import { useDebounce } from "use-debounce";

const Users = () => {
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
  } = usePaginatedTable<User>("users", getAllUsers, debouncedSearch);

  const { mutate: deleteUser } = useDeleteUser();
  const { canCreate, canUpdate, canDelete } = useModulePermissions("user");

  const [userLayer, setUserLayer] = useState<{
    open: boolean;
    data: User | null;
  }>({
    open: false,
    data: null,
  });

  const columns: Column<User>[] = useMemo(
    () => [
      { id: "firstName", label: "First Name", sortable: true },
      { id: "lastName", label: "Last Name", sortable: true },
      { id: "email", label: "Email" },
      { id: "phoneNumber", label: "Phone" },
      {
        id: "role",
        label: "Role",
        render: (row) => (
          <Typography>{row?.roles[0]?.roleName ?? ""}</Typography>
        ),
      },
      {
        id: "isActive",
        label: "Status",
        align: "center",
        render: (row) => <StatusChip active={row.isActive} />,
      },
    ],
    [],
  );

  const openUserForm = (user: User | null = null) => {
    setUserLayer({
      open: true,
      data: user,
    });
  };

  const closeUserForm = () => {
    setUserLayer({
      open: false,
      data: null,
    });
  };

  const handleDelete = (row: User) => {
    if (row.id) {
      deleteUser(row.id);
    }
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
            ? { addLabel: "Add User", onAdd: () => openUserForm() }
            : {})}
        />
        <DataTableContainer>
          <DataTable<User>
            rows={rows}
            columns={columns}
            totalCount={totalCount}
            loading={loading || isFetching}
            page={page}
            rowsPerPage={rowsPerPage}
            order={order}
            orderBy={orderBy}
            onDeleteClick={canDelete ? handleDelete : undefined}
            onRowClick={canUpdate ? openUserForm : undefined}
            onEditClick={canUpdate ? openUserForm : undefined}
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

        {userLayer.open && (
          <UserForm
            open={userLayer.open}
            onClose={closeUserForm}
            user={userLayer.data}
          />
        )}
      </PageCard>
    </PageLayout>
  );
};

export default Users;
