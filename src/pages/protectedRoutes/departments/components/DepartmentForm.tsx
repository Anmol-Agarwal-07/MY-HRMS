import { FormField, Input } from "@/components";
import FormLayout from "@/components/FormLayout";
import * as Yup from "yup";
import { Box, MenuItem, Stack } from "@mui/material";
import { Formik, type FormikProps } from "formik";
import { useRef } from "react";
import type { Department } from "@/types/departments";
import { useAddDepartment } from "@/hooks/departments/useAddDepartment";
import { useUpdateDepartment } from "@/hooks/departments/useUpdateDepartment";
import { useGetDesignations } from "@/hooks/designation/useGetDesignations";

interface DepartmentFormValues {
  id?: number;
  name: string;
  designationTypeId: number;
  description: string;
}

interface DepartmentFormProps {
  open: boolean;
  onClose: () => void;
  department?: Department | null;
  loading?: boolean;
}

const defaultValues: DepartmentFormValues = {
  name: "",
  designationTypeId: 0,
  description: "",
};

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  designationTypeId: Yup.number().required("Designation Type is required"),
});

const mapDepartmentToFormValues = (
  department?: Department | null,
): DepartmentFormValues => ({
  id: department?.id,
  name: department?.name || "",
  designationTypeId: department?.designationTypeId || 0,
  description: department?.description || "",
});

const DepartmentForm = ({
  open,
  onClose,
  department,
  loading = false,
}: DepartmentFormProps) => {
  const initialValues = department
    ? mapDepartmentToFormValues(department)
    : defaultValues;

  const isEdit = Boolean(department?.id);

  const formRef = useRef<FormikProps<DepartmentFormValues>>(null);
  const formId = `department-form-${department?.id || "new"}`;

  const { mutate: createDepartment, isPending: isCreating } =
    useAddDepartment();
  const { mutate: updateDepartment, isPending: isUpdating } =
    useUpdateDepartment();
  const { data: designationData, isLoading: designationLoading } =
    useGetDesignations();
  const designations = designationData || [];

  const handleSubmitForm = (values: DepartmentFormValues) => {
    if (values.id) {
      updateDepartment(values, {
        onSuccess: () => onClose(),
      });
    } else {
      createDepartment(values, {
        onSuccess: () => onClose(),
      });
    }
  };

  return (
    <Formik<DepartmentFormValues>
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
          title={isEdit ? "Edit Department" : "Create Department"}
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
              <FormField name="name" label="Department Name" required>
                <Input name="name" />
              </FormField>
              <FormField name="designationTypeId" label="Designation" required>
                <Input
                  name="designationTypeId"
                  select
                  disabled={designationLoading}
                >
                  {designationLoading ? (
                    <MenuItem value="">Loading...</MenuItem>
                  ) : (
                    designations.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))
                  )}
                </Input>
              </FormField>
              <FormField name="description" label="Description">
                <Input name="description" multiline rows={3} />
              </FormField>
            </Stack>
          </Box>
        </FormLayout>
      )}
    </Formik>
  );
};

export default DepartmentForm;
