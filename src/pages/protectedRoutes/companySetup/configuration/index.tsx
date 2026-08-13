import { useState } from "react";
import {
  Box,
  Button,
  FormControlLabel,
  MenuItem,
  Stack,
  Switch,
  Typography,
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
import type { CompanyConfiguration } from "@/types/companySetup/configuration";

interface ConfigurationFormValues {
  id?: number;
  companyProfileId: number;
  timeZone: string;
  dateFormat: string;
  currency: string;
  fiscalYearStart: string;
  fiscalYearEnd: string;
  workWeekStart: string;
  workWeekEnd: string;
  isActive: boolean;
}

const defaultValues: ConfigurationFormValues = {
  companyProfileId: 0,
  timeZone: "",
  dateFormat: "",
  currency: "",
  fiscalYearStart: "",
  fiscalYearEnd: "",
  workWeekStart: "",
  workWeekEnd: "",
  isActive: true,
};

const validationSchema = Yup.object({
  companyProfileId: Yup.number()
    .min(1, "Company profile is required")
    .required("Company profile is required"),
  timeZone: Yup.string().required("Time zone is required"),
  dateFormat: Yup.string().required("Date format is required"),
  currency: Yup.string().required("Currency is required"),
  fiscalYearStart: Yup.string().required("Fiscal year start is required"),
  fiscalYearEnd: Yup.string().required("Fiscal year end is required"),
  workWeekStart: Yup.string().required("Work week start is required"),
  workWeekEnd: Yup.string().required("Work week end is required"),
});

const mapConfigurationToFormValues = (
  config?: CompanyConfiguration | null,
): ConfigurationFormValues => ({
  id: config?.id,
  companyProfileId: config?.companyProfileId || 0,
  timeZone: config?.timeZone || "",
  dateFormat: config?.dateFormat || "",
  currency: config?.currency || "",
  fiscalYearStart: config?.fiscalYearStart || "",
  fiscalYearEnd: config?.fiscalYearEnd || "",
  workWeekStart: config?.workWeekStart || "",
  workWeekEnd: config?.workWeekEnd || "",
  isActive: config?.isActive ?? true,
});

const timeZoneOptions = [
  "UTC",
  "UTC+5:30 (India)",
  "UTC+8 (Singapore)",
  "UTC-5 (Eastern Time)",
  "UTC-8 (Pacific Time)",
];

const dateFormatOptions = ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"];

const currencyOptions = ["INR", "USD", "EUR", "SGD", "GBP"];

const dayOptions = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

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

  return (
    <Box px={4}>
      <PageCard>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Company Configuration
        </Typography>
        <Formik<ConfigurationFormValues>
          key={selectedCompanyProfileId ?? "new"}
          initialValues={initialValues}
          enableReinitialize
          validateOnMount
          validationSchema={validationSchema}
          onSubmit={(values, { setSubmitting }) => {
            saveConfiguration(values, {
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
              sx={{ maxWidth: 600 }}
            >
              <Stack spacing={2}>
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
                          {profile.companyName}
                        </MenuItem>
                      ))
                    )}
                  </Input>
                </FormField>

                {selectedCompanyProfileId && configurationLoading && (
                  <Box sx={{ py: 4 }}>
                    <Loader />
                  </Box>
                )}

                {!configurationLoading && selectedCompanyProfileId && (
                  <>
                    <FormField name="timeZone" label="Time Zone" required>
                      <Input name="timeZone" select>
                        {timeZoneOptions.map((option) => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </Input>
                    </FormField>
                    <FormField name="dateFormat" label="Date Format" required>
                      <Input name="dateFormat" select>
                        {dateFormatOptions.map((option) => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </Input>
                    </FormField>
                    <FormField name="currency" label="Currency" required>
                      <Input name="currency" select>
                        {currencyOptions.map((option) => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </Input>
                    </FormField>
                    <FormField
                      name="fiscalYearStart"
                      label="Fiscal Year Start"
                      required
                    >
                      <Input name="fiscalYearStart" select>
                        {dayOptions.map((option) => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </Input>
                    </FormField>
                    <FormField
                      name="fiscalYearEnd"
                      label="Fiscal Year End"
                      required
                    >
                      <Input name="fiscalYearEnd" select>
                        {dayOptions.map((option) => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </Input>
                    </FormField>
                    <FormField
                      name="workWeekStart"
                      label="Work Week Start"
                      required
                    >
                      <Input name="workWeekStart" select>
                        {dayOptions.map((option) => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </Input>
                    </FormField>
                    <FormField name="workWeekEnd" label="Work Week End" required>
                      <Input name="workWeekEnd" select>
                        {dayOptions.map((option) => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </Input>
                    </FormField>
                    {configurationData && (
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
                    )}
                    <Box>
                      <Button
                        type="submit"
                        variant="contained"
                        disabled={!dirty || !isValid || isSubmitting || isSaving}
                      >
                        {isSaving ? "Saving..." : "Save Configuration"}
                      </Button>
                    </Box>
                  </>
                )}
              </Stack>
            </Box>
          )}
        </Formik>
      </PageCard>
    </Box>
  );
};

export default Configuration;