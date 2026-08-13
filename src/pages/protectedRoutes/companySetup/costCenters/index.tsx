import { useMemo, useState } from "react";
import { Box } from "@mui/material";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import PageCard from "@/components/pageLayout/PageCard";
import PageToolbar from "@/components/pageLayout/PageToolbar";
import StatusChip from "@/components/StatusChip";

import { getAllCostCenters } from "@/api/companySetup/costCenterController";
import { useDeleteCostCenter } from "@/hooks/companySetup/useCostCenters";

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
        id: "costCenterName",
        label: "Cost Center Name",
        sortable: true,
      },
      {
        id: "costCenterCode",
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
    <Box px={4}>
      <PageCard>
        <PageToolbar
          search={search}
          onSearchChange={handleSearchChange}
          addLabel="Add Cost Center"
          onAdd={() => openCostCenterForm()}
        />

        <Box
          sx={{
            height: "calc(100vh - 210px)",
            overflowX: "auto",
            pt: 2,
          }}
        >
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
            onRowClick={openCostCenterForm}
            onEditClick={openCostCenterForm}
            onDeleteClick={handleDelete}
          />
        </Box>

        {costCenterLayer.open && (
          <CostCenterForm
            open={costCenterLayer.open}
            costCenter={costCenterLayer.data}
            onClose={closeCostCenterForm}
          />
        )}
      </PageCard>
    </Box>
  );
};

export default CostCenters;