import { useMemo, useState } from "react";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import DataTableContainer from "@/components/pageLayout/DataTableContainer";
import PageCard from "@/components/pageLayout/PageCard";
import PageLayout from "@/components/pageLayout/PageLayout";
import PageToolbar from "@/components/pageLayout/PageToolbar";
import StatusChip from "@/components/StatusChip";

import { getAllCompanyProfiles } from "@/api/companySetup/companyProfileController";
import { useModulePermissions } from "@/permissions";

import CompanyProfileForm from "./components/CompanyProfileForm";
import type { CompanyProfile } from "@/types/companySetup/companyProfile";
import { useDebounce } from "use-debounce";

const CompanyProfile = () => {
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
  } = usePaginatedTable<CompanyProfile>(
    "companyProfiles",
    getAllCompanyProfiles,
    debouncedSearch,
  );

  const [companyProfileLayer, setCompanyProfileLayer] = useState<{
    open: boolean;
    data: CompanyProfile | null;
  }>({
    open: false,
    data: null,
  });
  const { canCreate, canUpdate } = useModulePermissions("company_setup");

  const columns: Column<CompanyProfile>[] = useMemo(
    () => [
      {
        id: "brandName",
        label: "Brand Name",
        sortable: true,
      },
      {
        id: "legalName",
        label: "Legal Name",
        render: (row) => row.legalName || "-",
      },
      {
        id: "gstNumber",
        label: "GST Number",
        render: (row) => row.gstNumber || "-",
      },
      {
        id: "email",
        label: "Email",
        render: (row) => row.email || "-",
      },
      {
        id: "phoneNumber",
        label: "Phone",
        render: (row) => row.phoneNumber || "-",
      },
      {
        id: "isActive",
        label: "Status",
        render: (row) => <StatusChip active={row.isActive} />,
      },
    ],
    [],
  );

  const openCompanyProfileForm = (profile: CompanyProfile | null = null) => {
    setCompanyProfileLayer({
      open: true,
      data: profile,
    });
  };

  const closeCompanyProfileForm = () => {
    setCompanyProfileLayer({
      open: false,
      data: null,
    });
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
                addLabel: "Add Company Profile",
                onAdd: () => openCompanyProfileForm(),
              }
            : {})}
        />

        <DataTableContainer>
          <DataTable<CompanyProfile>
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
            onRowClick={canUpdate ? openCompanyProfileForm : undefined}
            onEditClick={canUpdate ? openCompanyProfileForm : undefined}
          />
        </DataTableContainer>

        {companyProfileLayer.open && (
          <CompanyProfileForm
            open={companyProfileLayer.open}
            companyProfile={companyProfileLayer.data}
            onClose={closeCompanyProfileForm}
          />
        )}
      </PageCard>
    </PageLayout>
  );
};

export default CompanyProfile;