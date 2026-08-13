import { useMemo, useState } from "react";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import DataTableContainer from "@/components/pageLayout/DataTableContainer";
import PageCard from "@/components/pageLayout/PageCard";
import PageLayout from "@/components/pageLayout/PageLayout";
import PageToolbar from "@/components/pageLayout/PageToolbar";

import { getAllDesignations } from "@/api/services/designation/designationApis";
import { useDeleteDesignation } from "@/hooks/designation/useDeleteDesignation";
import { useModulePermissions } from "@/permissions";

import DesignationForm from "./components/DesignationForm";
import type { Designation } from "@/types/designation";
import { useDebounce } from "use-debounce";

const Designations = () => {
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
  } = usePaginatedTable<Designation>(
    "designations",
    getAllDesignations,
    debouncedSearch,
  );

  const { mutate: deleteDesignation } = useDeleteDesignation();
  const { canCreate, canUpdate, canDelete } =
    useModulePermissions("company_setup");

  const [designationLayer, setDesignationLayer] = useState<{
    open: boolean;
    data: Designation | null;
  }>({
    open: false,
    data: null,
  });

  const columns: Column<Designation>[] = useMemo(
    () => [
      {
        id: "name",
        label: "Designation Name",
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

  const openDesignationForm = (designation: Designation | null = null) => {
    setDesignationLayer({
      open: true,
      data: designation,
    });
  };

  const closeDesignationForm = () => {
    setDesignationLayer({
      open: false,
      data: null,
    });
  };

  const handleDelete = (row: Designation) => {
    if (row.id) {
      deleteDesignation(row.id);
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
            ? {
                addLabel: "Add Designation",
                onAdd: () => openDesignationForm(),
              }
            : {})}
        />

        <DataTableContainer>
          <DataTable<Designation>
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
            onRowClick={canUpdate ? openDesignationForm : undefined}
            onEditClick={canUpdate ? openDesignationForm : undefined}
            onDeleteClick={canDelete ? handleDelete : undefined}
          />
        </DataTableContainer>
        {designationLayer.open && (
          <DesignationForm
            open={designationLayer.open}
            designation={designationLayer.data}
            onClose={closeDesignationForm}
          />
        )}
      </PageCard>
    </PageLayout>
  );
};

export default Designations;
