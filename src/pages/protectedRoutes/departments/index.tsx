import { useMemo, useState } from "react";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import DataTableContainer from "@/components/pageLayout/DataTableContainer";
import PageCard from "@/components/pageLayout/PageCard";
import PageLayout from "@/components/pageLayout/PageLayout";
import PageToolbar from "@/components/pageLayout/PageToolbar";

import { getAllDepartments } from "@/api/services/departments/departmentApis";
import { useDeleteDepartment } from "@/hooks/departments/useDeleteDepartment";
import { useModulePermissions } from "@/permissions";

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
  const { canCreate, canUpdate, canDelete } =
    useModulePermissions("company_setup");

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
    <PageLayout sx={{ p: 2 }}>
      <PageCard>
        <PageToolbar
          search={search}
          onSearchChange={handleSearchChange}
          {...(canCreate
            ? { addLabel: "Add Department", onAdd: () => openDepartmentForm() }
            : {})}
        />

        <DataTableContainer>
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
            onRowClick={canUpdate ? openDepartmentForm : undefined}
            onEditClick={canUpdate ? openDepartmentForm : undefined}
            onDeleteClick={canDelete ? handleDelete : undefined}
          />
        </DataTableContainer>

        {departmentLayer.open && (
          <DepartmentForm
            open={departmentLayer.open}
            department={departmentLayer.data}
            onClose={closeDepartmentForm}
          />
        )}
      </PageCard>
    </PageLayout>
  );
};

export default Departments;
