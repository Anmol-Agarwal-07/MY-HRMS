import { FormField, Input } from "@/components";
import FormLayout from "@/components/FormLayout";
import * as Yup from "yup";
import { Box, FormControlLabel, MenuItem, Stack, Switch } from "@mui/material";
import { Formik, type FormikProps } from "formik";
import { useRef } from "react";
import type {
  AddBranchPayload,
  Branch,
  BranchPayload,
} from "@/types/companySetup/branch";
import {
  useAddBranch,
  useUpdateBranch,
} from "@/hooks/companySetup/useBranches";
import { useGetCompanyProfiles } from "@/hooks/companySetup/useCompanyProfile";

interface BranchFormValues {
  id?: number;
  companyProfileId: number;
  branchName: string;
  branchCode: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  isActive: boolean;
}

interface BranchFormProps {
  open: boolean;
  onClose: () => void;
  branch?: Branch | null;
  loading?: boolean;
}

const defaultValues: BranchFormValues = {
  companyProfileId: 0,
  branchName: "",
  branchCode: "",
  address: "",
  city: "",
  state: "",
  country: "",
  postalCode: "",
  isActive: true,
};

const validationSchema = Yup.object({
  branchName: Yup.string().required("Branch name is required"),
  branchCode: Yup.string().required("Branch code is required"),
  companyProfileId: Yup.number()
    .min(1, "Company profile is required")
    .required("Company profile is required"),
});

const mapBranchToFormValues = (branch?: Branch | null): BranchFormValues => ({
  id: branch?.id,
  companyProfileId: branch?.companyProfileId || 0,
  branchName: branch?.branchName || "",
  branchCode: branch?.branchCode || "",
  address: branch?.address || "",
  city: branch?.city || "",
  state: branch?.state || "",
  country: branch?.country || "",
  postalCode: branch?.postalCode || "",
  isActive: branch?.isActive ?? true,
});

const toAddPayload = (values: BranchFormValues): AddBranchPayload => ({
  companyProfileId: values.companyProfileId,
  branchName: values.branchName,
  branchCode: values.branchCode,
  address: values.address,
  city: values.city,
  state: values.state,
  country: values.country,
  postalCode: values.postalCode,
  isActive: values.isActive,
});

const toUpdatePayload = (values: BranchFormValues): BranchPayload => ({
  id: values.id,
  ...toAddPayload(values),
});

const BranchForm = ({ open, onClose, branch, loading = false }: BranchFormProps) => {
  const initialValues = branch ? mapBranchToFormValues(branch) : defaultValues;

  const isEdit = Boolean(branch?.id);

  const formRef = useRef<FormikProps<BranchFormValues>>(null);
  const formId = `branch-form-${branch?.id || "new"}`;

  const { mutate: createBranch, isPending: isCreating } = useAddBranch();
  const { mutate: updateBranch, isPending: isUpdating } = useUpdateBranch();
  const { data: companyProfilesData, isLoading: companyProfilesLoading } =
    useGetCompanyProfiles();
  const companyProfiles = companyProfilesData || [];

  const handleSubmitForm = (values: BranchFormValues) => {
    if (values.id) {
      updateBranch(toUpdatePayload(values), {
        onSuccess: () => onClose(),
      });
    } else {
      createBranch(toAddPayload(values), {
        onSuccess: () => onClose(),
      });
    }
  };

  return (
    <Formik<BranchFormValues>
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
          title={isEdit ? "Edit Branch" : "Create Branch"}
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
              <FormField name="branchName" label="Branch Name" required>
                <Input name="branchName" />
              </FormField>
              <FormField name="branchCode" label="Branch Code" required>
                <Input name="branchCode" />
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

export default BranchForm;