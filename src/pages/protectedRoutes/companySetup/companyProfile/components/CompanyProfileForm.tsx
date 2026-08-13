import { FormField, Input } from "@/components";
import FormLayout from "@/components/FormLayout";
import * as Yup from "yup";
import { Box, FormControlLabel, Stack, Switch } from "@mui/material";
import { Formik, type FormikProps } from "formik";
import { useRef } from "react";
import type { CompanyProfile } from "@/types/companySetup/companyProfile";
import { useAddCompanyProfile, useUpdateCompanyProfile } from "@/hooks/companySetup/useCompanyProfile";

interface CompanyProfileFormValues {
  id?: number;
  companyName: string;
  legalName: string;
  registrationNumber: string;
  taxId: string;
  email: string;
  phoneNumber: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  website: string;
  isActive: boolean;
}

interface CompanyProfileFormProps {
  open: boolean;
  onClose: () => void;
  companyProfile?: CompanyProfile | null;
  loading?: boolean;
}

const defaultValues: CompanyProfileFormValues = {
  companyName: "",
  legalName: "",
  registrationNumber: "",
  taxId: "",
  email: "",
  phoneNumber: "",
  address: "",
  city: "",
  state: "",
  country: "",
  postalCode: "",
  website: "",
  isActive: true,
};

const validationSchema = Yup.object({
  companyName: Yup.string().required("Company name is required"),
  legalName: Yup.string(),
  registrationNumber: Yup.string(),
  taxId: Yup.string(),
  email: Yup.string().email("Enter a valid email"),
  phoneNumber: Yup.string(),
  address: Yup.string(),
  city: Yup.string(),
  state: Yup.string(),
  country: Yup.string(),
  postalCode: Yup.string(),
  website: Yup.string().url("Enter a valid URL"),
});

const mapCompanyProfileToFormValues = (
  profile?: CompanyProfile | null,
): CompanyProfileFormValues => ({
  id: profile?.id,
  companyName: profile?.companyName || "",
  legalName: profile?.legalName || "",
  registrationNumber: profile?.registrationNumber || "",
  taxId: profile?.taxId || "",
  email: profile?.email || "",
  phoneNumber: profile?.phoneNumber || "",
  address: profile?.address || "",
  city: profile?.city || "",
  state: profile?.state || "",
  country: profile?.country || "",
  postalCode: profile?.postalCode || "",
  website: profile?.website || "",
  isActive: profile?.isActive ?? true,
});

const CompanyProfileForm = ({
  open,
  onClose,
  companyProfile,
  loading = false,
}: CompanyProfileFormProps) => {
  const initialValues = companyProfile
    ? mapCompanyProfileToFormValues(companyProfile)
    : defaultValues;

  const isEdit = Boolean(companyProfile?.id);

  const formRef = useRef<FormikProps<CompanyProfileFormValues>>(null);
  const formId = `company-profile-form-${companyProfile?.id || "new"}`;

  const { mutate: createCompanyProfile, isPending: isCreating } =
    useAddCompanyProfile();
  const { mutate: updateCompanyProfile, isPending: isUpdating } =
    useUpdateCompanyProfile();

  const handleSubmitForm = (values: CompanyProfileFormValues) => {
    if (values.id) {
      updateCompanyProfile(values, {
        onSuccess: () => onClose(),
      });
    } else {
      createCompanyProfile(values, {
        onSuccess: () => onClose(),
      });
    }
  };

  return (
    <Formik<CompanyProfileFormValues>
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
          title={isEdit ? "Edit Company Profile" : "Create Company Profile"}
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
              <FormField name="companyName" label="Company Name" required>
                <Input name="companyName" />
              </FormField>
              <FormField name="legalName" label="Legal Name">
                <Input name="legalName" />
              </FormField>
              <FormField name="registrationNumber" label="Registration Number">
                <Input name="registrationNumber" />
              </FormField>
              <FormField name="taxId" label="Tax ID">
                <Input name="taxId" />
              </FormField>
              <FormField name="email" label="Email">
                <Input name="email" />
              </FormField>
              <FormField name="phoneNumber" label="Phone Number">
                <Input name="phoneNumber" />
              </FormField>
              <FormField name="address" label="Address">
                <Input name="address" multiline rows={2} />
              </FormField>
              <FormField name="city" label="City">
                <Input name="city" />
              </FormField>
              <FormField name="state" label="State">
                <Input name="state" />
              </FormField>
              <FormField name="country" label="Country">
                <Input name="country" />
              </FormField>
              <FormField name="postalCode" label="Postal Code">
                <Input name="postalCode" />
              </FormField>
              <FormField name="website" label="Website">
                <Input name="website" />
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

export default CompanyProfileForm;