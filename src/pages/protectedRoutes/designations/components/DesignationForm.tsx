import { FormField, Input } from "@/components";
import FormLayout from "@/components/FormLayout";
import * as Yup from "yup";
import { Box, Stack } from "@mui/material";
import { Formik, type FormikProps } from "formik";
import { useRef } from "react";
import type { Designation } from "@/types/designation";
import { useAddDesignation } from "@/hooks/designation/useAddDesignation";
import { useUpdateDesignation } from "@/hooks/designation/useUpdateDesignation";

interface DesignationFormValues {
  id?: number;
  name: string;
  description: string;
}

interface DesignationFormProps {
  open: boolean;
  onClose: () => void;
  designation?: Designation | null;
  loading?: boolean;
}

const defaultValues: DesignationFormValues = {
  name: "",
  description: "",
};

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
});

const mapToFormValues = (
  designation?: Designation | null,
): DesignationFormValues => ({
  id: designation?.id,
  name: designation?.name || "",
  description: designation?.description || "",
});

const DesignationForm = ({
  open,
  onClose,
  designation,
  loading = false,
}: DesignationFormProps) => {
  const initialValues = designation
    ? mapToFormValues(designation)
    : defaultValues;

  const isEdit = Boolean(designation?.id);

  const formRef = useRef<FormikProps<DesignationFormValues>>(null);
  const formId = `designation-form-${designation?.id || "new"}`;

  const { mutate: createDesignation, isPending: isCreating } =
    useAddDesignation();
  const { mutate: updateDesignation, isPending: isUpdating } =
    useUpdateDesignation();

  const handleSubmitForm = (values: DesignationFormValues) => {
    if (values.id) {
      updateDesignation(values, {
        onSuccess: () => onClose(),
      });
    } else {
      createDesignation(values, {
        onSuccess: () => onClose(),
      });
    }
  };

  return (
    <Formik<DesignationFormValues>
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
          title={isEdit ? "Edit Designation" : "Create Designation"}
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
              <FormField name="name" label="Designation Name" required>
                <Input name="name" />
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

export default DesignationForm;
