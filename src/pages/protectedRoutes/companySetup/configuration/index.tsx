import { useState } from "react";
import {
  Box,
  Button,
  FormControlLabel,
  MenuItem,
  Select,
  Switch,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { Formik } from "formik";
import * as Yup from "yup";

import { FormField, Input, Loader } from "@/components";
import PageCard from "@/components/pageLayout/PageCard";

import { useGetCompanyProfiles } from "@/hooks/companySetup/useCompanyProfile";
import {
  useGetConfiguration,
  useSaveConfiguration,
} from "@/hooks/companySetup/useConfiguration";
import { Permission } from "@/permissions";
import type {
  CompanyConfiguration,
  CompanyConfigurationPayload,
} from "@/types/companySetup/configuration";

interface ConfigurationFormValues {
  id?: number;
  companyProfileId: number;
  workingDays: string;
  weeklyOffs: string;
  financialYearStartMonth: number;
  payrollCycleStartDay: number;
  payrollCycleEndDay: number;
  isActive: boolean;
}

const defaultValues: ConfigurationFormValues = {
  companyProfileId: 0,
  workingDays: "",
  weeklyOffs: "",
  financialYearStartMonth: 0,
  payrollCycleStartDay: 0,
  payrollCycleEndDay: 0,
  isActive: true,
};

const validationSchema = Yup.object({
  companyProfileId: Yup.number()
    .min(1, "Company profile is required")
    .required("Company profile is required"),
  workingDays: Yup.string().required("Working days are required"),
  weeklyOffs: Yup.string().required("Weekly offs are required"),
  financialYearStartMonth: Yup.number()
    .min(1, "Financial year start month is required")
    .max(12, "Enter a valid month")
    .required("Financial year start month is required"),
  payrollCycleStartDay: Yup.number()
    .min(1, "Payroll cycle start day is required")
    .max(31, "Enter a valid day")
    .required("Payroll cycle start day is required"),
  payrollCycleEndDay: Yup.number()
    .min(1, "Payroll cycle end day is required")
    .max(31, "Enter a valid day")
    .required("Payroll cycle end day is required"),
});

const dayOptions = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const monthOptions = [
  { value: 1, label: "January" },
  { value: 2, label: "February" },
  { value: 3, label: "March" },
  { value: 4, label: "April" },
  { value: 5, label: "May" },
  { value: 6, label: "June" },
  { value: 7, label: "July" },
  { value: 8, label: "August" },
  { value: 9, label: "September" },
  { value: 10, label: "October" },
  { value: 11, label: "November" },
  { value: 12, label: "December" },
];

const parseDays = (value: string) =>
  value
    ? value
        .split(",")
        .map((day) => day.trim())
        .filter(Boolean)
    : [];

const formatDays = (days: string[]) => days.join(",");

const mapConfigurationToFormValues = (
  config?: CompanyConfiguration | null,
): ConfigurationFormValues => ({
  id: config?.id,
  companyProfileId: config?.companyProfileId || 0,
  workingDays: config?.workingDays || "",
  weeklyOffs: config?.weeklyOffs || "",
  financialYearStartMonth: config?.financialYearStartMonth || 0,
  payrollCycleStartDay: config?.payrollCycleStartDay || 0,
  payrollCycleEndDay: config?.payrollCycleEndDay || 0,
  isActive: config?.isActive ?? true,
});

const toSavePayload = (
  values: ConfigurationFormValues,
): CompanyConfigurationPayload => ({
  ...(values.id ? { id: values.id } : {}),
  companyProfileId: values.companyProfileId,
  workingDays: values.workingDays,
  weeklyOffs: values.weeklyOffs,
  financialYearStartMonth: values.financialYearStartMonth,
  payrollCycleStartDay: values.payrollCycleStartDay,
  payrollCycleEndDay: values.payrollCycleEndDay,
  isActive: values.isActive,
});

const Configuration = () => {
  const { data: companyProfilesData, isLoading: companyProfilesLoading } =
    useGetCompanyProfiles();
  const companyProfiles = companyProfilesData || [];

  const [selectedCompanyProfileId, setSelectedCompanyProfileId] = useState<
    number | undefined
  >(undefined);

  const { data: configurationData, isLoading: configurationLoading } =
    useGetConfiguration(selectedCompanyProfileId);
  const { mutate: saveConfiguration, isPending: isSaving } =
    useSaveConfiguration();

  const initialValues = configurationData
    ? mapConfigurationToFormValues(configurationData)
    : { ...defaultValues, companyProfileId: selectedCompanyProfileId || 0 };

  const handleDaysChange =
    (
      field: "workingDays" | "weeklyOffs",
      setFieldValue: (field: string, value: string) => void,
    ) =>
    (event: SelectChangeEvent<string[]>) => {
      const value = event.target.value;
      setFieldValue(
        field,
        formatDays(typeof value === "string" ? value.split(",") : value),
      );
    };

  return (
    <Box
      p={2}
      sx={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: 0,
        height: "100%",
      }}
    >
      <PageCard>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            minHeight: 0,
            height: "100%",
          }}
        >
          <Typography variant="h6" sx={{ mb: 2, flexShrink: 0 }}>
            Company Configuration
          </Typography>

        <Formik<ConfigurationFormValues>
          key={selectedCompanyProfileId ?? "new"}
          initialValues={initialValues}
          enableReinitialize
          validateOnMount
          validationSchema={validationSchema}
          onSubmit={(values, { setSubmitting }) => {
            saveConfiguration(toSavePayload(values), {
              onSuccess: () => setSubmitting(false),
              onError: () => setSubmitting(false),
            });
          }}
        >
          {({
            handleSubmit,
            values,
            setFieldValue,
            dirty,
            isValid,
            isSubmitting,
          }) => (
            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                minHeight: 0,
              }}
            >
              <Box
                sx={{
                  flex: 1,
                  minHeight: 0,
                  overflowY: "auto",
                  pr: 1,
                }}
              >
                <Box
                  display="grid"
                  gridTemplateColumns={{
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  }}
                  gap={2}
                >
                  <Box gridColumn={{ xs: "1", sm: "1 / -1" }}>
                    <FormField
                      name="companyProfileId"
                      label="Company Profile"
                      required
                    >
                      <Input
                        name="companyProfileId"
                        select
                        disabled={companyProfilesLoading}
                        onChange={(e) => {
                          const profileId = Number(e.target.value);
                          setSelectedCompanyProfileId(profileId);
                          setFieldValue("companyProfileId", profileId);
                        }}
                      >
                        {companyProfilesLoading ? (
                          <MenuItem value="">Loading...</MenuItem>
                        ) : (
                          companyProfiles.map((profile) => (
                            <MenuItem key={profile.id} value={profile.id}>
                              {profile.brandName}
                            </MenuItem>
                          ))
                        )}
                      </Input>
                    </FormField>
                  </Box>

                  {selectedCompanyProfileId && configurationLoading && (
                    <Box gridColumn={{ xs: "1", sm: "1 / -1" }} sx={{ py: 4 }}>
                      <Loader />
                    </Box>
                  )}

                  {!configurationLoading && selectedCompanyProfileId && (
                    <>
                      <FormField
                        name="workingDays"
                        label="Working Days"
                        required
                      >
                        <Select
                          multiple
                          fullWidth
                          value={parseDays(values.workingDays)}
                          onChange={handleDaysChange(
                            "workingDays",
                            setFieldValue,
                          )}
                          renderValue={(selected) => selected.join(", ")}
                        >
                          {dayOptions.map((option) => (
                            <MenuItem key={option} value={option}>
                              {option}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormField>

                      <FormField name="weeklyOffs" label="Weekly Offs" required>
                        <Select
                          multiple
                          fullWidth
                          value={parseDays(values.weeklyOffs)}
                          onChange={handleDaysChange(
                            "weeklyOffs",
                            setFieldValue,
                          )}
                          renderValue={(selected) => selected.join(", ")}
                        >
                          {dayOptions.map((option) => (
                            <MenuItem key={option} value={option}>
                              {option}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormField>

                      <FormField
                        name="financialYearStartMonth"
                        label="Financial Year Start Month"
                        required
                      >
                        <Input name="financialYearStartMonth" select>
                          <MenuItem value={0}>Select month</MenuItem>
                          {monthOptions.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </Input>
                      </FormField>

                      <FormField
                        name="payrollCycleStartDay"
                        label="Payroll Cycle Start Day"
                        required
                      >
                        <Input
                          name="payrollCycleStartDay"
                          type="number"
                          slotProps={{ htmlInput: { min: 1, max: 31 } }}
                        />
                      </FormField>

                      <FormField
                        name="payrollCycleEndDay"
                        label="Payroll Cycle End Day"
                        required
                      >
                        <Input
                          name="payrollCycleEndDay"
                          type="number"
                          slotProps={{ htmlInput: { min: 1, max: 31 } }}
                        />
                      </FormField>

                      {configurationData && (
                        <Box display="flex" alignItems="center">
                          <FormControlLabel
                            control={
                              <Switch
                                checked={values.isActive}
                                onChange={(e) =>
                                  setFieldValue("isActive", e.target.checked)
                                }
                              />
                            }
                            label="Active"
                          />
                        </Box>
                      )}
                    </>
                  )}
                </Box>
              </Box>

              {!configurationLoading && selectedCompanyProfileId && (
                <Box
                  sx={{
                    flexShrink: 0,
                    pt: 2,
                    borderTop: 1,
                    borderColor: "divider",
                    mt: 2,
                  }}
                >
                  <Permission permission="company_setup.update">
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={
                        !dirty || !isValid || isSubmitting || isSaving
                      }
                    >
                      {isSaving ? "Saving..." : "Save Configuration"}
                    </Button>
                  </Permission>
                </Box>
              )}
            </Box>
          )}
        </Formik>
        </Box>
      </PageCard>
    </Box>
  );
};

export default Configuration;
