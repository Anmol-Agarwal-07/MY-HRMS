import { useMemo, useState } from "react";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import DataTableContainer from "@/components/pageLayout/DataTableContainer";
import PageCard from "@/components/pageLayout/PageCard";
import PageLayout from "@/components/pageLayout/PageLayout";
import PageToolbar from "@/components/pageLayout/PageToolbar";
import StatusChip from "@/components/StatusChip";

import { getAllCostCenters } from "@/api/companySetup/costCenterController";
import { useDeleteCostCenter } from "@/hooks/companySetup/useCostCenters";
import { useModulePermissions } from "@/permissions";

import CostCenterForm from "./components/CostCenterForm";
import type { CostCenter } from "@/types/companySetup/costCenter";
import { useDebounce } from "use-debounce";

const CostCenters = () => {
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
  } = usePaginatedTable<CostCenter>(
    "costCenters",
    getAllCostCenters,
    debouncedSearch,
  );

  const { mutate: deleteCostCenter } = useDeleteCostCenter();
  const { canCreate, canUpdate, canDelete } =
    useModulePermissions("company_setup");

  const [costCenterLayer, setCostCenterLayer] = useState<{
    open: boolean;
    data: CostCenter | null;
  }>({
    open: false,
    data: null,
  });

  const columns: Column<CostCenter>[] = useMemo(
    () => [
      {
        id: "name",
        label: "Cost Center Name",
        sortable: true,
      },
      {
        id: "code",
        label: "Cost Center Code",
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

  const openCostCenterForm = (costCenter: CostCenter | null = null) => {
    setCostCenterLayer({
      open: true,
      data: costCenter,
    });
  };

  const closeCostCenterForm = () => {
    setCostCenterLayer({
      open: false,
      data: null,
    });
  };

  const handleDelete = (row: CostCenter) => {
    if (row.id) {
      deleteCostCenter(row.id);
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
                addLabel: "Add Cost Center",
                onAdd: () => openCostCenterForm(),
              }
            : {})}
        />

        <DataTableContainer>
          <DataTable<CostCenter>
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
            onRowClick={canUpdate ? openCostCenterForm : undefined}
            onEditClick={canUpdate ? openCostCenterForm : undefined}
            onDeleteClick={canDelete ? handleDelete : undefined}
          />
        </DataTableContainer>

        {costCenterLayer.open && (
          <CostCenterForm
            open={costCenterLayer.open}
            costCenter={costCenterLayer.data}
            onClose={closeCostCenterForm}
          />
        )}
      </PageCard>
    </PageLayout>
  );
};

export default CostCenters;