import { FormField, Input } from "@/components";
import FormLayout from "@/components/FormLayout";
import * as Yup from "yup";
import { Box, FormControlLabel, MenuItem, Stack, Switch } from "@mui/material";
import { Formik, type FormikProps } from "formik";
import { useRef } from "react";
import type { BusinessUnit } from "@/types/companySetup/businessUnit";
import {
  useAddBusinessUnit,
  useUpdateBusinessUnit,
} from "@/hooks/companySetup/useBusinessUnits";
import { useGetCompanyProfiles } from "@/hooks/companySetup/useCompanyProfile";

interface BusinessUnitFormValues {
  id?: number;
  businessUnitName: string;
  businessUnitCode: string;
  description: string;
  companyProfileId: number;
  isActive: boolean;
}

interface BusinessUnitFormProps {
  open: boolean;
  onClose: () => void;
  businessUnit?: BusinessUnit | null;
  loading?: boolean;
}

const defaultValues: BusinessUnitFormValues = {
  businessUnitName: "",
  businessUnitCode: "",
  description: "",
  companyProfileId: 0,
  isActive: true,
};

const validationSchema = Yup.object({
  businessUnitName: Yup.string().required("Business unit name is required"),
  businessUnitCode: Yup.string().required("Business unit code is required"),
  companyProfileId: Yup.number()
    .min(1, "Company profile is required")
    .required("Company profile is required"),
});

const mapBusinessUnitToFormValues = (
  businessUnit?: BusinessUnit | null,
): BusinessUnitFormValues => ({
  id: businessUnit?.id,
  businessUnitName: businessUnit?.businessUnitName || "",
  businessUnitCode: businessUnit?.businessUnitCode || "",
  description: businessUnit?.description || "",
  companyProfileId: businessUnit?.companyProfileId || 0,
  isActive: businessUnit?.isActive ?? true,
});

const BusinessUnitForm = ({
  open,
  onClose,
  businessUnit,
  loading = false,
}: BusinessUnitFormProps) => {
  const initialValues = businessUnit
    ? mapBusinessUnitToFormValues(businessUnit)
    : defaultValues;

  const isEdit = Boolean(businessUnit?.id);

  const formRef = useRef<FormikProps<BusinessUnitFormValues>>(null);
  const formId = `business-unit-form-${businessUnit?.id || "new"}`;

  const { mutate: createBusinessUnit, isPending: isCreating } =
    useAddBusinessUnit();
  const { mutate: updateBusinessUnit, isPending: isUpdating } =
    useUpdateBusinessUnit();
  const { data: companyProfilesData, isLoading: companyProfilesLoading } =
    useGetCompanyProfiles();
  const companyProfiles = companyProfilesData || [];

  const handleSubmitForm = (values: BusinessUnitFormValues) => {
    if (values.id) {
      updateBusinessUnit(values, {
        onSuccess: () => onClose(),
      });
    } else {
      createBusinessUnit(values, {
        onSuccess: () => onClose(),
      });
    }
  };

  return (
    <Formik<BusinessUnitFormValues>
      initialValues={initialValues}
      enableReinitialize
      validateOnMount
      validationSchema={validationSchema}
      onSubmit={(values, { setSubmitting }) => {
        handleSubmitForm(values);
        setSubmitting(false);
      }}
      innerRef={formRef}
    >
      {({ handleSubmit, dirty, isValid, isSubmitting }) => (
        <FormLayout
          open={open}
          title={isEdit ? "Edit Business Unit" : "Create Business Unit"}
          onClose={onClose}
          submitText={isEdit ? "Update" : "Save"}
          disableSubmit={
            !dirty || !isValid || isSubmitting || isCreating || isUpdating
          }
          loading={loading || isSubmitting || isCreating || isUpdating}
          formId={formId}
        >
          <Box component="form" id={formId} onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <FormField name="businessUnitName" label="Business Unit Name" required>
                <Input name="businessUnitName" />
              </FormField>
              <FormField name="businessUnitCode" label="Business Unit Code" required>
                <Input name="businessUnitCode" />
              </FormField>
              <FormField name="companyProfileId" label="Company Profile" required>
                <Input
                  name="companyProfileId"
                  select
                  disabled={companyProfilesLoading}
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
              <FormField name="description" label="Description">
                <Input name="description" multiline rows={3} />
              </FormField>
              {isEdit && (
                <FormControlLabel
                  control={
                    <Switch
                      checked={initialValues.isActive}
                      onChange={(e) => {
                        formRef.current?.setFieldValue(
                          "isActive",
                          e.target.checked,
                        );
                      }}
                    />
                  }
                  label="Active"
                />
              )}
            </Stack>
          </Box>
        </FormLayout>
      )}
    </Formik>
  );
};

export default BusinessUnitForm;