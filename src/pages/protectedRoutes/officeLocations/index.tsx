import { useMemo, useState } from "react";
import { Box } from "@mui/material";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import PageCard from "@/components/pageLayout/PageCard";
import PageToolbar from "@/components/pageLayout/PageToolbar";
import StatusChip from "@/components/StatusChip";

import { getAllOfficeLocations } from "@/api/services/officeLocations/officeLocationApis";
import { useDeleteOfficeLocation } from "@/hooks/officeLocation/useDeleteOfficeLocation";

import OfficeLocationForm from "./components/OfficeLocationForm";
import type { OfficeLocation } from "@/types/officeLocations";
import { useDebounce } from "use-debounce";

const OfficeLocations = () => {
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
  } = usePaginatedTable<OfficeLocation>(
    "officeLocations",
    getAllOfficeLocations,
    debouncedSearch,
  );

  const { mutate: deleteOfficeLocation } = useDeleteOfficeLocation();

  const [officeLocationLayer, setOfficeLocationLayer] = useState<{
    open: boolean;
    data: OfficeLocation | null;
  }>({
    open: false,
    data: null,
  });

  const columns: Column<OfficeLocation>[] = useMemo(
    () => [
      {
        id: "locationName",
        label: "Location Name",
        sortable: true,
      },
      {
        id: "address",
        label: "Address",
        render: (row) => row.address || "-",
      },
      {
        id: "allowedRadiusMeters",
        label: "Radius (m)",
      },
      {
        id: "isActive",
        label: "Status",
        render: (row) => <StatusChip active={row.isActive} />,
      },
    ],
    [],
  );

  const openOfficeLocationForm = (
    officeLocation: OfficeLocation | null = null,
  ) => {
    setOfficeLocationLayer({
      open: true,
      data: officeLocation,
    });
  };

  const closeOfficeLocationForm = () => {
    setOfficeLocationLayer({
      open: false,
      data: null,
    });
  };

  const handleDelete = (row: OfficeLocation) => {
    if (row.id) {
      deleteOfficeLocation(row.id);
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
          addLabel="Add Office"
          onAdd={() => openOfficeLocationForm()}
        />

        <Box
          sx={{
            height: "calc(100vh - 210px)",
            overflowX: "auto",
            pt: 2,
          }}
        >
          <DataTable<OfficeLocation>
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
            onRowClick={openOfficeLocationForm}
            onEditClick={openOfficeLocationForm}
            onDeleteClick={handleDelete}
          />
        </Box>

        {officeLocationLayer.open && (
          <OfficeLocationForm
            open={officeLocationLayer.open}
            officeLocation={officeLocationLayer.data}
            onClose={closeOfficeLocationForm}
          />
        )}
      </PageCard>
    </Box>
  );
};

export default OfficeLocations;
