import { FormField, Input } from "@/components";
import FormLayout from "@/components/FormLayout";
import * as Yup from "yup";
import { Box, FormControlLabel, Stack, Switch } from "@mui/material";
import { Formik, type FormikProps } from "formik";
import type { Role } from "@/types/roles";
import { useRef } from "react";
import { useAddRole } from "@/hooks/roles/useAddRole";
import { useUpdateRole } from "@/hooks/roles/useUpdateRole";

interface RoleFormValues {
  id?: string;
  name: string;
  description: string;
  isActive: boolean;
}

interface RoleFormProps {
  open: boolean;
  onClose: () => void;
  role?: Role | null;
  loading?: boolean;
}

const defaultValues: RoleFormValues = {
  name: "",
  description: "",
  isActive: true,
};

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
});

const mapRoleToFormValues = (role?: Role | null): RoleFormValues => ({
  id: role?.id,
  name: role?.name || "",
  description: role?.description || "",
  isActive: role?.isActive ?? true,
});

const RoleForm = ({ open, onClose, role, loading = false }: RoleFormProps) => {
  const initialValues = role ? mapRoleToFormValues(role) : defaultValues;
  const isEdit = Boolean(role?.id);
  const roleFormRef = useRef<FormikProps<RoleFormValues>>(null);
  const { mutate: createRole, isPending: isCreating } = useAddRole();
  const { mutate: updateRoleFn, isPending: isUpdating } = useUpdateRole();
  const formId = `role-form-${role?.id || "new"}`;

  const onSubmit = (values: RoleFormValues) => {
    const payload = {
      id: values.id,
      name: values.name,
      description: values.description,
      isActive: values.isActive,
    };

    if (values.id) {
      updateRoleFn(payload, {
        onSuccess: () => onClose(),
      });
    } else {
      createRole(payload, {
        onSuccess: () => onClose(),
      });
    }
  };

  return (
    <Formik<RoleFormValues>
      initialValues={initialValues}
      enableReinitialize
      validationSchema={validationSchema}
      onSubmit={(values, { setSubmitting }) => {
        onSubmit(values);
        setSubmitting(false);
      }}
      innerRef={roleFormRef}
      validateOnMount
    >
      {({
        handleSubmit,
        values,
        setFieldValue,
        dirty,
        isValid,
        isSubmitting,
      }) => (
        <FormLayout
          open={open}
          title={isEdit ? "Edit Role" : "Create Role"}
          onClose={onClose}
          submitText={isEdit ? "Update" : "Save"}
          disableSubmit={!dirty || !isValid || isCreating || isUpdating}
          loading={loading || isSubmitting || isCreating || isUpdating}
          formId={formId}
        >
          <Box component="form" id={formId} onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <FormField name="name" label="Name" required>
                <Input name="name" placeholder="Enter role name" />
              </FormField>
              <FormField name="description" label="Description">
                <Input
                  name="description"
                  placeholder="Enter description"
                  multiline
                  rows={3}
                />
              </FormField>
              {isEdit && (
                <FormControlLabel
                  control={
                    <Switch
                      checked={values.isActive}
                      onChange={(e) =>
                        setFieldValue("isActive", e.target.checked)
                      }
                    />
                  }
                  label={values.isActive ? "Active" : "Inactive"}
                />
              )}
            </Stack>
          </Box>
        </FormLayout>
      )}
    </Formik>
  );
};

export default RoleForm;
