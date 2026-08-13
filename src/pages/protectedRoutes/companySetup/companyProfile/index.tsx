import { useMemo, useState } from "react";
import { Box } from "@mui/material";

import usePaginatedTable from "@/components/dataTable/usePaginatedData";
import DataTable, { type Column } from "@/components/dataTable";
import PageCard from "@/components/pageLayout/PageCard";
import PageToolbar from "@/components/pageLayout/PageToolbar";
import StatusChip from "@/components/StatusChip";

import { getAllCompanyProfiles } from "@/api/companySetup/companyProfileController";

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

  const columns: Column<CompanyProfile>[] = useMemo(
    () => [
      {
        id: "companyName",
        label: "Company Name",
        sortable: true,
      },
      {
        id: "legalName",
        label: "Legal Name",
        render: (row) => row.legalName || "-",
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
    <Box px={4}>
      <PageCard>
        <PageToolbar
          search={search}
          onSearchChange={handleSearchChange}
          addLabel="Add Company Profile"
          onAdd={() => openCompanyProfileForm()}
        />

        <Box
          sx={{
            height: "calc(100vh - 210px)",
            overflowX: "auto",
            pt: 2,
          }}
        >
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
            onRowClick={openCompanyProfileForm}
            onEditClick={openCompanyProfileForm}
          />
        </Box>

        {companyProfileLayer.open && (
          <CompanyProfileForm
            open={companyProfileLayer.open}
            companyProfile={companyProfileLayer.data}
            onClose={closeCompanyProfileForm}
          />
        )}
      </PageCard>
    </Box>
  );
};

export default CompanyProfile;