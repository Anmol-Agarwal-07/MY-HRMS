import { FormField, Input } from "@/components";
import FormLayout from "@/components/FormLayout";
import * as Yup from "yup";
import { Box, FormControlLabel, Stack, Switch } from "@mui/material";
import { Formik, type FormikProps } from "formik";
import { useRef } from "react";
import type {
  AddCompanyProfilePayload,
  CompanyProfile,
  CompanyProfilePayload,
} from "@/types/companySetup/companyProfile";
import {
  useAddCompanyProfile,
  useUpdateCompanyProfile,
} from "@/hooks/companySetup/useCompanyProfile";

interface CompanyProfileFormValues {
  id?: number;
  legalName: string;
  brandName: string;
  logoUrl: string;
  gstNumber: string;
  panNumber: string;
  tanNumber: string;
  registeredOfficeAddress: string;
  website: string;
  email: string;
  phoneNumber: string;
  isActive: boolean;
}

interface CompanyProfileFormProps {
  open: boolean;
  onClose: () => void;
  companyProfile?: CompanyProfile | null;
  loading?: boolean;
}

const defaultValues: CompanyProfileFormValues = {
  legalName: "",
  brandName: "",
  logoUrl: "",
  gstNumber: "",
  panNumber: "",
  tanNumber: "",
  registeredOfficeAddress: "",
  website: "",
  email: "",
  phoneNumber: "",
  isActive: true,
};

const validationSchema = Yup.object({
  legalName: Yup.string().required("Legal name is required"),
  brandName: Yup.string().required("Brand name is required"),
  logoUrl: Yup.string().test(
    "is-url-or-empty",
    "Enter a valid URL",
    (value) => !value || Yup.string().url().isValidSync(value),
  ),
  gstNumber: Yup.string(),
  panNumber: Yup.string(),
  tanNumber: Yup.string(),
  registeredOfficeAddress: Yup.string().required("Registered office address is required"),
  website: Yup.string().test(
    "is-url-or-empty",
    "Enter a valid URL",
    (value) => !value || Yup.string().url().isValidSync(value),
  ),
  email: Yup.string().email("Enter a valid email"),
  phoneNumber: Yup.string(),
});

const mapCompanyProfileToFormValues = (
  profile?: CompanyProfile | null,
): CompanyProfileFormValues => ({
  id: profile?.id,
  legalName: profile?.legalName || "",
  brandName: profile?.brandName || "",
  logoUrl: profile?.logoUrl || "",
  gstNumber: profile?.gstNumber || "",
  panNumber: profile?.panNumber || "",
  tanNumber: profile?.tanNumber || "",
  registeredOfficeAddress: profile?.registeredOfficeAddress || "",
  website: profile?.website || "",
  email: profile?.email || "",
  phoneNumber: profile?.phoneNumber || "",
  isActive: profile?.isActive ?? true,
});

const toAddPayload = (
  values: CompanyProfileFormValues,
): AddCompanyProfilePayload => ({
  legalName: values.legalName,
  brandName: values.brandName,
  logoUrl: values.logoUrl,
  gstNumber: values.gstNumber,
  panNumber: values.panNumber,
  tanNumber: values.tanNumber,
  registeredOfficeAddress: values.registeredOfficeAddress,
  website: values.website,
  email: values.email,
  phoneNumber: values.phoneNumber,
  isActive: values.isActive,
});

const toUpdatePayload = (
  values: CompanyProfileFormValues,
): CompanyProfilePayload => ({
  id: values.id,
  ...toAddPayload(values),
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
      updateCompanyProfile(toUpdatePayload(values), {
        onSuccess: () => onClose(),
      });
    } else {
      createCompanyProfile(toAddPayload(values), {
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
              <FormField name="legalName" label="Legal Name" required>
                <Input name="legalName" />
              </FormField>
              <FormField name="brandName" label="Brand Name" required>
                <Input name="brandName" />
              </FormField>
              <FormField name="logoUrl" label="Logo URL">
                <Input name="logoUrl" />
              </FormField>
              <FormField name="gstNumber" label="GST Number">
                <Input name="gstNumber" />
              </FormField>
              <FormField name="panNumber" label="PAN Number">
                <Input name="panNumber" />
              </FormField>
              <FormField name="tanNumber" label="TAN Number">
                <Input name="tanNumber" />
              </FormField>
              <FormField
                name="registeredOfficeAddress"
                label="Registered Office Address"
                required
              >
                <Input name="registeredOfficeAddress" multiline rows={2} />
              </FormField>
              <FormField name="website" label="Website">
                <Input name="website" />
              </FormField>
              <FormField name="email" label="Email">
                <Input name="email" />
              </FormField>
              <FormField name="phoneNumber" label="Phone Number">
                <Input name="phoneNumber" />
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