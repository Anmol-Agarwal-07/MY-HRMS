import { FormField, Input } from "@/components";
import FormLayout from "@/components/FormLayout";
import * as Yup from "yup";
import { Box, FormControlLabel, MenuItem, Stack, Switch } from "@mui/material";
import { Formik, type FormikProps } from "formik";
import { useRef } from "react";
import type { Branch } from "@/types/companySetup/branch";
import {
  useAddBranch,
  useUpdateBranch,
} from "@/hooks/companySetup/useBranches";
import { useGetCompanyProfiles } from "@/hooks/companySetup/useCompanyProfile";

interface BranchFormValues {
  id?: number;
  branchName: string;
  branchCode: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  phoneNumber: string;
  email: string;
  companyProfileId: number;
  isActive: boolean;
}

interface BranchFormProps {
  open: boolean;
  onClose: () => void;
  branch?: Branch | null;
  loading?: boolean;
}

const defaultValues: BranchFormValues = {
  branchName: "",
  branchCode: "",
  address: "",
  city: "",
  state: "",
  country: "",
  postalCode: "",
  phoneNumber: "",
  email: "",
  companyProfileId: 0,
  isActive: true,
};

const validationSchema = Yup.object({
  branchName: Yup.string().required("Branch name is required"),
  branchCode: Yup.string().required("Branch code is required"),
  companyProfileId: Yup.number()
    .min(1, "Company profile is required")
    .required("Company profile is required"),
  email: Yup.string().email("Enter a valid email"),
});

const mapBranchToFormValues = (branch?: Branch | null): BranchFormValues => ({
  id: branch?.id,
  branchName: branch?.branchName || "",
  branchCode: branch?.branchCode || "",
  address: branch?.address || "",
  city: branch?.city || "",
  state: branch?.state || "",
  country: branch?.country || "",
  postalCode: branch?.postalCode || "",
  phoneNumber: branch?.phoneNumber || "",
  email: branch?.email || "",
  companyProfileId: branch?.companyProfileId || 0,
  isActive: branch?.isActive ?? true,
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
      updateBranch(values, {
        onSuccess: () => onClose(),
      });
    } else {
      createBranch(values, {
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
                        {profile.companyName}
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
              <FormField name="phoneNumber" label="Phone Number">
                <Input name="phoneNumber" />
              </FormField>
              <FormField name="email" label="Email">
                <Input name="email" />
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