import { useMemo, useState } from "react";
import { Box } from "@mui/material";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import PageCard from "@/components/pageLayout/PageCard";
import PageToolbar from "@/components/pageLayout/PageToolbar";

import { getAllDepartments } from "@/api/services/departments/departmentApis";
import { useDeleteDepartment } from "@/hooks/departments/useDeleteDepartment";

import DepartmentForm from "./components/DepartmentForm";
import type { Department } from "@/types/departments";
import { useDebounce } from "use-debounce";

const Departments = () => {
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
  } = usePaginatedTable<Department>(
    "departments",
    getAllDepartments,
    debouncedSearch,
  );

  const { mutate: deleteDepartment } = useDeleteDepartment();

  const [departmentLayer, setDepartmentLayer] = useState<{
    open: boolean;
    data: Department | null;
  }>({
    open: false,
    data: null,
  });

  const columns: Column<Department>[] = useMemo(
    () => [
      {
        id: "name",
        label: "Department Name",
        sortable: true,
      },
      {
        id: "designationTypeName",
        label: "Designation Type",
        sortable: true,
      },
      {
        id: "description",
        label: "Description",
        render: (row) => row.description || "-",
      },
    ],
    [],
  );

  const openDepartmentForm = (department: Department | null = null) => {
    setDepartmentLayer({
      open: true,
      data: department,
    });
  };

  const closeDepartmentForm = () => {
    setDepartmentLayer({
      open: false,
      data: null,
    });
  };

  const handleDelete = (row: Department) => {
    if (row.id) {
      deleteDepartment(row.id);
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
          addLabel="Add Department"
          onAdd={() => openDepartmentForm()}
        />

        <Box
          sx={{
            height: "calc(100vh - 210px)",
            overflowX: "auto",
            pt: 2,
          }}
        >
          <DataTable<Department>
            columns={columns}
            rows={rows}
            totalCount={totalCount}
            loading={loading || isFetching}
            page={page}
            rowsPerPage={rowsPerPage}
            order={order}
            orderBy={orderBy}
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
            onRowClick={openDepartmentForm}
            onEditClick={openDepartmentForm}
            onDeleteClick={handleDelete}
          />
        </Box>

        {departmentLayer.open && (
          <DepartmentForm
            open={departmentLayer.open}
            department={departmentLayer.data}
            onClose={closeDepartmentForm}
          />
        )}
      </PageCard>
    </Box>
  );
};

export default Departments;
