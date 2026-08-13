import { useMemo, useState } from "react";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import DataTableContainer from "@/components/pageLayout/DataTableContainer";
import PageCard from "@/components/pageLayout/PageCard";
import PageLayout from "@/components/pageLayout/PageLayout";
import PageToolbar from "@/components/pageLayout/PageToolbar";
import StatusChip from "@/components/StatusChip";

import { getAllOfficeLocations } from "@/api/services/officeLocations/officeLocationApis";
import { useDeleteOfficeLocation } from "@/hooks/officeLocation/useDeleteOfficeLocation";
import { useModulePermissions } from "@/permissions";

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
  const { canCreate, canUpdate, canDelete } =
    useModulePermissions("company_setup");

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
    <PageLayout sx={{ p: 2 }}>
      <PageCard>
        <PageToolbar
          search={search}
          onSearchChange={handleSearchChange}
          {...(canCreate
            ? {
                addLabel: "Add Office",
                onAdd: () => openOfficeLocationForm(),
              }
            : {})}
        />

        <DataTableContainer>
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
            onRowClick={canUpdate ? openOfficeLocationForm : undefined}
            onEditClick={canUpdate ? openOfficeLocationForm : undefined}
            onDeleteClick={canDelete ? handleDelete : undefined}
          />
        </DataTableContainer>

        {officeLocationLayer.open && (
          <OfficeLocationForm
            open={officeLocationLayer.open}
            officeLocation={officeLocationLayer.data}
            onClose={closeOfficeLocationForm}
          />
        )}
      </PageCard>
    </PageLayout>
  );
};

export default OfficeLocations;
