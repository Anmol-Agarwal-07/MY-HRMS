import { FormField, Input } from "@/components";
import FormLayout from "@/components/FormLayout";
import * as Yup from "yup";
import { Box, FormControlLabel, MenuItem, Stack, Switch } from "@mui/material";
import { Formik, type FormikProps } from "formik";
import { useRef } from "react";
import type {
  AddCostCenterPayload,
  CostCenter,
  CostCenterPayload,
} from "@/types/companySetup/costCenter";
import {
  useAddCostCenter,
  useUpdateCostCenter,
} from "@/hooks/companySetup/useCostCenters";
import { useGetCompanyProfiles } from "@/hooks/companySetup/useCompanyProfile";

interface CostCenterFormValues {
  id?: number;
  companyProfileId: number;
  name: string;
  code: string;
  description: string;
  isActive: boolean;
}

interface CostCenterFormProps {
  open: boolean;
  onClose: () => void;
  costCenter?: CostCenter | null;
  loading?: boolean;
}

const defaultValues: CostCenterFormValues = {
  companyProfileId: 0,
  name: "",
  code: "",
  description: "",
  isActive: true,
};

const validationSchema = Yup.object({
  name: Yup.string().required("Cost center name is required"),
  code: Yup.string().required("Cost center code is required"),
  companyProfileId: Yup.number()
    .min(1, "Company profile is required")
    .required("Company profile is required"),
});

const mapCostCenterToFormValues = (
  costCenter?: CostCenter | null,
): CostCenterFormValues => ({
  id: costCenter?.id,
  companyProfileId: costCenter?.companyProfileId || 0,
  name: costCenter?.name || "",
  code: costCenter?.code || "",
  description: costCenter?.description || "",
  isActive: costCenter?.isActive ?? true,
});

const toAddPayload = (values: CostCenterFormValues): AddCostCenterPayload => ({
  companyProfileId: values.companyProfileId,
  name: values.name,
  code: values.code,
  description: values.description,
  isActive: values.isActive,
});

const toUpdatePayload = (values: CostCenterFormValues): CostCenterPayload => ({
  id: values.id,
  ...toAddPayload(values),
});

const CostCenterForm = ({
  open,
  onClose,
  costCenter,
  loading = false,
}: CostCenterFormProps) => {
  const initialValues = costCenter
    ? mapCostCenterToFormValues(costCenter)
    : defaultValues;

  const isEdit = Boolean(costCenter?.id);

  const formRef = useRef<FormikProps<CostCenterFormValues>>(null);
  const formId = `cost-center-form-${costCenter?.id || "new"}`;

  const { mutate: createCostCenter, isPending: isCreating } =
    useAddCostCenter();
  const { mutate: updateCostCenter, isPending: isUpdating } =
    useUpdateCostCenter();
  const { data: companyProfilesData, isLoading: companyProfilesLoading } =
    useGetCompanyProfiles();
  const companyProfiles = companyProfilesData || [];

  const handleSubmitForm = (values: CostCenterFormValues) => {
    if (values.id) {
      updateCostCenter(toUpdatePayload(values), {
        onSuccess: () => onClose(),
      });
    } else {
      createCostCenter(toAddPayload(values), {
        onSuccess: () => onClose(),
      });
    }
  };

  return (
    <Formik<CostCenterFormValues>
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
          title={isEdit ? "Edit Cost Center" : "Create Cost Center"}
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
              <FormField name="name" label="Cost Center Name" required>
                <Input name="name" />
              </FormField>
              <FormField name="code" label="Cost Center Code" required>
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

export default CostCenterForm;
