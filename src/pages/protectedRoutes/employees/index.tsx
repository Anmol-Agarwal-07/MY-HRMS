import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import DataTableContainer from "@/components/pageLayout/DataTableContainer";
import PageCard from "@/components/pageLayout/PageCard";
import PageLayout from "@/components/pageLayout/PageLayout";
import PageToolbar from "@/components/pageLayout/PageToolbar";
import StatusChip from "@/components/StatusChip";

import { getAllEmployees } from "@/api/services/employees/employeeApi";
import { useDeleteEmployee } from "@/hooks/employees/useDeleteEmployee";
import { useModulePermissions } from "@/permissions";
import { PATHS } from "@/routes";
import type { Employee } from "@/types/employees";
import { useDebounce } from "use-debounce";

const Employees = () => {
  const navigate = useNavigate();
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
  } = usePaginatedTable<Employee>(
    "employees",
    getAllEmployees,
    debouncedSearch,
  );

  const { mutate: deleteEmployee } = useDeleteEmployee();
  const { canCreate, canUpdate, canDelete } = useModulePermissions("employee");

  const columns: Column<Employee>[] = useMemo(
    () => [
      {
        id: "fullName",
        label: "Name",
        render: (row) => `${row.firstName} ${row.lastName}`,
      },
      {
        id: "employeeCode",
        label: "Employee Code",
        sortable: true,
      },
      {
        id: "email",
        label: "Email",
      },
      {
        id: "phoneNumber",
        label: "Phone",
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

  const openEmployee = (employee: Employee) => {
    if (employee.id) {
      navigate(`${PATHS.EMPLOYEES}/${employee.id}`);
    }
  };

  const addEmployee = () => {
    navigate(PATHS.EMPLOYEE_ADD);
  };

  const handleDelete = (row: Employee) => {
    if (row.id) {
      deleteEmployee(row.id);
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
            ? { addLabel: "Add Employee", onAdd: addEmployee }
            : {})}
        />
        <DataTableContainer>
          <DataTable<Employee>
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
            onRowClick={canUpdate ? openEmployee : undefined}
            onEditClick={canUpdate ? openEmployee : undefined}
            onDeleteClick={canDelete ? handleDelete : undefined}
          />
        </DataTableContainer>
      </PageCard>
    </PageLayout>
  );
};

export default Employees;
