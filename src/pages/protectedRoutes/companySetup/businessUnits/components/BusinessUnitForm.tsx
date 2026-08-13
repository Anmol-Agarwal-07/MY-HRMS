import { FormField, Input } from "@/components";
import FormLayout from "@/components/FormLayout";
import * as Yup from "yup";
import { Box, FormControlLabel, MenuItem, Stack, Switch } from "@mui/material";
import { Formik, type FormikProps } from "formik";
import { useRef } from "react";
import type {
  AddBusinessUnitPayload,
  BusinessUnit,
  BusinessUnitPayload,
} from "@/types/companySetup/businessUnit";
import {
  useAddBusinessUnit,
  useUpdateBusinessUnit,
} from "@/hooks/companySetup/useBusinessUnits";
import { useGetCompanyProfiles } from "@/hooks/companySetup/useCompanyProfile";

interface BusinessUnitFormValues {
  id?: number;
  companyProfileId: number;
  name: string;
  code: string;
  description: string;
  isActive: boolean;
}

interface BusinessUnitFormProps {
  open: boolean;
  onClose: () => void;
  businessUnit?: BusinessUnit | null;
  loading?: boolean;
}

const defaultValues: BusinessUnitFormValues = {
  companyProfileId: 0,
  name: "",
  code: "",
  description: "",
  isActive: true,
};

const validationSchema = Yup.object({
  name: Yup.string().required("Business unit name is required"),
  code: Yup.string().required("Business unit code is required"),
  companyProfileId: Yup.number()
    .min(1, "Company profile is required")
    .required("Company profile is required"),
});

const mapBusinessUnitToFormValues = (
  businessUnit?: BusinessUnit | null,
): BusinessUnitFormValues => ({
  id: businessUnit?.id,
  companyProfileId: businessUnit?.companyProfileId || 0,
  name: businessUnit?.name || "",
  code: businessUnit?.code || "",
  description: businessUnit?.description || "",
  isActive: businessUnit?.isActive ?? true,
});

const toAddPayload = (
  values: BusinessUnitFormValues,
): AddBusinessUnitPayload => ({
  companyProfileId: values.companyProfileId,
  name: values.name,
  code: values.code,
  description: values.description,
  isActive: values.isActive,
});

const toUpdatePayload = (
  values: BusinessUnitFormValues,
): BusinessUnitPayload => ({
  id: values.id,
  ...toAddPayload(values),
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
      updateBusinessUnit(toUpdatePayload(values), {
        onSuccess: () => onClose(),
      });
    } else {
      createBusinessUnit(toAddPayload(values), {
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
              <FormField name="name" label="Business Unit Name" required>
                <Input name="name" />
              </FormField>
              <FormField name="code" label="Business Unit Code" required>
                <Input name="code" />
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
                        {profile.brandName}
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
