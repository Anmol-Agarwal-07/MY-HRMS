import { useMemo, useState } from "react";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import DataTableContainer from "@/components/pageLayout/DataTableContainer";
import PageCard from "@/components/pageLayout/PageCard";
import PageLayout from "@/components/pageLayout/PageLayout";
import PageToolbar from "@/components/pageLayout/PageToolbar";
import StatusChip from "@/components/StatusChip";

import { getAllBusinessUnits } from "@/api/companySetup/businessUnitController";
import { useDeleteBusinessUnit } from "@/hooks/companySetup/useBusinessUnits";
import { useModulePermissions } from "@/permissions";

import BusinessUnitForm from "./components/BusinessUnitForm";
import type { BusinessUnit } from "@/types/companySetup/businessUnit";
import { useDebounce } from "use-debounce";

const BusinessUnits = () => {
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
  } = usePaginatedTable<BusinessUnit>(
    "businessUnits",
    getAllBusinessUnits,
    debouncedSearch,
  );

  const { mutate: deleteBusinessUnit } = useDeleteBusinessUnit();
  const { canCreate, canUpdate, canDelete } =
    useModulePermissions("company_setup");

  const [businessUnitLayer, setBusinessUnitLayer] = useState<{
    open: boolean;
    data: BusinessUnit | null;
  }>({
    open: false,
    data: null,
  });

  const columns: Column<BusinessUnit>[] = useMemo(
    () => [
      {
        id: "name",
        label: "Business Unit Name",
        sortable: true,
      },
      {
        id: "code",
        label: "Business Unit Code",
      },
      {
        id: "description",
        label: "Description",
        render: (row) => row.description || "-",
      },
      {
        id: "isActive",
        label: "Status",
        render: (row) => <StatusChip active={row.isActive} />,
      },
    ],
    [],
  );

  const openBusinessUnitForm = (businessUnit: BusinessUnit | null = null) => {
    setBusinessUnitLayer({
      open: true,
      data: businessUnit,
    });
  };

  const closeBusinessUnitForm = () => {
    setBusinessUnitLayer({
      open: false,
      data: null,
    });
  };

  const handleDelete = (row: BusinessUnit) => {
    if (row.id) {
      deleteBusinessUnit(row.id);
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
                addLabel: "Add Business Unit",
                onAdd: () => openBusinessUnitForm(),
              }
            : {})}
        />

        <DataTableContainer>
          <DataTable<BusinessUnit>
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
            onRowClick={canUpdate ? openBusinessUnitForm : undefined}
            onEditClick={canUpdate ? openBusinessUnitForm : undefined}
            onDeleteClick={canDelete ? handleDelete : undefined}
          />
        </DataTableContainer>

        {businessUnitLayer.open && (
          <BusinessUnitForm
            open={businessUnitLayer.open}
            businessUnit={businessUnitLayer.data}
            onClose={closeBusinessUnitForm}
          />
        )}
      </PageCard>
    </PageLayout>
  );
};

export default BusinessUnits;