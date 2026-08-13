import { useMemo, useState } from "react";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import DataTableContainer from "@/components/pageLayout/DataTableContainer";
import PageCard from "@/components/pageLayout/PageCard";
import PageLayout from "@/components/pageLayout/PageLayout";
import PageToolbar from "@/components/pageLayout/PageToolbar";
import StatusChip from "@/components/StatusChip";

import { getAllBranches } from "@/api/companySetup/branchController";
import { useDeleteBranch } from "@/hooks/companySetup/useBranches";
import { useModulePermissions } from "@/permissions";

import BranchForm from "./components/BranchForm";
import type { Branch } from "@/types/companySetup/branch";
import { useDebounce } from "use-debounce";

const Branches = () => {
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
  } = usePaginatedTable<Branch>("branches", getAllBranches, debouncedSearch);

  const { mutate: deleteBranch } = useDeleteBranch();
  const { canCreate, canUpdate, canDelete } =
    useModulePermissions("company_setup");

  const [branchLayer, setBranchLayer] = useState<{
    open: boolean;
    data: Branch | null;
  }>({
    open: false,
    data: null,
  });

  const columns: Column<Branch>[] = useMemo(
    () => [
      {
        id: "branchName",
        label: "Branch Name",
        sortable: true,
      },
      {
        id: "branchCode",
        label: "Branch Code",
      },
      {
        id: "city",
        label: "City",
        render: (row) => row.city || "-",
      },
      {
        id: "country",
        label: "Country",
        render: (row) => row.country || "-",
      },
      {
        id: "isActive",
        label: "Status",
        render: (row) => <StatusChip active={row.isActive} />,
      },
    ],
    [],
  );

  const openBranchForm = (branch: Branch | null = null) => {
    setBranchLayer({
      open: true,
      data: branch,
    });
  };

  const closeBranchForm = () => {
    setBranchLayer({
      open: false,
      data: null,
    });
  };

  const handleDelete = (row: Branch) => {
    if (row.id) {
      deleteBranch(row.id);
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
            ? { addLabel: "Add Branch", onAdd: () => openBranchForm() }
            : {})}
        />

        <DataTableContainer>
          <DataTable<Branch>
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
            onRowClick={canUpdate ? openBranchForm : undefined}
            onEditClick={canUpdate ? openBranchForm : undefined}
            onDeleteClick={canDelete ? handleDelete : undefined}
          />
        </DataTableContainer>

        {branchLayer.open && (
          <BranchForm
            open={branchLayer.open}
            branch={branchLayer.data}
            onClose={closeBranchForm}
          />
        )}
      </PageCard>
    </PageLayout>
  );
};

export default Branches;