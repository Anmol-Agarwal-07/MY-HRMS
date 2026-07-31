import { useMemo, useState } from "react";
import { Box, Typography } from "@mui/material";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import PageCard from "@/components/pageLayout/PageCard";
import PageToolbar from "@/components/pageLayout/PageToolbar";
import StatusChip from "@/components/StatusChip";

import { getAllUsers } from "@/api/services/users/userApi";
import { useDeleteUser } from "@/hooks/users/useDeleteUser";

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
    <Box px={4}>
      <PageCard>
        <PageToolbar
          search={search}
          onSearchChange={handleSearchChange}
          addLabel="Add User"
          onAdd={() => openUserForm()}
        />
        <Box sx={{ height: "calc(100vh - 210px)", overflowX: "auto", pt: 2 }}>
          <DataTable<User>
            rows={rows}
            columns={columns}
            totalCount={totalCount}
            loading={loading || isFetching}
            page={page}
            rowsPerPage={rowsPerPage}
            order={order}
            orderBy={orderBy}
            onDeleteClick={handleDelete}
            onRowClick={openUserForm}
            onEditClick={openUserForm}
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
        </Box>

        {userLayer.open && (
          <UserForm
            open={userLayer.open}
            onClose={closeUserForm}
            user={userLayer.data}
          />
        )}
      </PageCard>
    </Box>
  );
};

export default Users;
