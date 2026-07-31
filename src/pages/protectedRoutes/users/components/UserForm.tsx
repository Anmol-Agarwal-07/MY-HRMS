import { useEffect, useRef } from "react";
import * as Yup from "yup";
import { Formik, type FormikProps } from "formik";
import { Box, FormControlLabel, MenuItem, Stack, Switch } from "@mui/material";

import { FormField, Input } from "@/components";
import FormLayout from "@/components/FormLayout";

import type { User, UserPayload } from "@/types/users";

import { useAddUser } from "@/hooks/users/useAddUser";
import { useUpdateUser } from "@/hooks/users/useUpdateUser";

import { useGetRoles } from "@/hooks/roles/useGetRoles";

import { useGetUserRoleByUserId } from "@/hooks/userRole/useGetUserRoleByUserId";
import { useAddUpdateUserRole } from "@/hooks/userRole/useAddUpdateUserRole";
import type { Role } from "@/types/userRole";
import { useQueryClient } from "@tanstack/react-query";

export interface UserFormValues {
  id?: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  address: string;
  roleIds: string[];
  isActive: boolean;
}

interface UserFormProps {
  open: boolean;
  onClose: () => void;
  user?: User | null;
  loading?: boolean;
}

const defaultValues: UserFormValues = {
  firstName: "",
  lastName: "",
  phoneNumber: "",
  email: "",
  address: "",
  roleIds: [],
  isActive: true,
};

const validationSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  phoneNumber: Yup.string()
    .matches(/^[0-9]{10}$/, "Enter valid 10 digit phone")
    .required("Phone is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  roleIds: Yup.array().of(Yup.string()).min(1, "Select at least one role"),
});

const mapUserToFormValues = (user?: User | null): UserFormValues => ({
  id: user?.id ? String(user.id) : undefined,
  firstName: user?.firstName ?? "",
  lastName: user?.lastName ?? "",
  phoneNumber: user?.phoneNumber ? String(user.phoneNumber) : "",
  email: user?.email ?? "",
  address: user?.address ?? "",
  roleIds: [],
  isActive: user?.isActive ?? true,
});

const UserForm = ({ open, onClose, user, loading = false }: UserFormProps) => {
  const isEdit = Boolean(user?.id);
  const initialValues = user ? mapUserToFormValues(user) : defaultValues;
  const formRef = useRef<FormikProps<UserFormValues>>(null);
  const formId = `user-form-${user?.id ?? "new"}`;
  const { mutateAsync: createUser, isPending: isCreating } = useAddUser();
  const { mutateAsync: updateUser, isPending: isUpdating } = useUpdateUser();
  const { mutateAsync: saveUserRoles, isPending: isSavingRole } =
    useAddUpdateUserRole();
  const { data: rolesData, isLoading: rolesLoading } = useGetRoles();
  const roles = rolesData ?? [];
  const { data: userRoles } = useGetUserRoleByUserId(
    String(user?.id),
    !!user?.id,
  );
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!userRoles) return;
    formRef.current?.setFieldValue(
      "roleIds",
      userRoles.roles.map((roles: Role) => String(roles.roleId)),
    );
  }, [userRoles]);

  const handleSubmitForm = async (values: UserFormValues) => {
    const payload: UserPayload = {
      id: values.id,
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      phoneNumber: values.phoneNumber,
      address: values.address,
    };

    try {
      let userId = values.id;
      if (values.id) {
        await updateUser(payload);
      } else {
        const response = await createUser(payload);
        userId = String(response.responseData.id);
      }
      await saveUserRoles({
        userId: userId!,
        roleIds: values.roleIds,
      });
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Formik<UserFormValues>
      initialValues={initialValues}
      enableReinitialize
      validationSchema={validationSchema}
      onSubmit={async (values, { setSubmitting }) => {
        await handleSubmitForm(values);
        setSubmitting(false);
      }}
      innerRef={formRef}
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
          title={isEdit ? "Edit User" : "Create User"}
          onClose={onClose}
          submitText={isEdit ? "Update" : "Save"}
          disableSubmit={
            !dirty || !isValid || isCreating || isUpdating || isSavingRole
          }
          loading={
            loading || isSubmitting || isCreating || isUpdating || isSavingRole
          }
          formId={formId}
        >
          <Box component="form" id={formId} onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <FormField name="firstName" label="First Name" required>
                <Input name="firstName" />
              </FormField>
              <FormField name="lastName" label="Last Name" required>
                <Input name="lastName" />
              </FormField>
              <FormField name="phoneNumber" label="Phone" required>
                <Input name="phoneNumber" />
              </FormField>
              <FormField name="email" label="Email" required>
                <Input name="email" />
              </FormField>
              <FormField name="address" label="Address">
                <Input name="address" multiline rows={3} />
              </FormField>
              <FormField name="roleIds" label="Roles" required>
                <Input
                  name="roleIds"
                  select
                  disabled={rolesLoading}
                  value={values.roleIds[0] ?? ""}
                  onChange={(e) => setFieldValue("roleIds", [e.target.value])}
                >
                  {rolesLoading ? (
                    <MenuItem disabled>Loading...</MenuItem>
                  ) : (
                    roles.map((role) => (
                      <MenuItem key={role.id} value={String(role.id)}>
                        {role.name}
                      </MenuItem>
                    ))
                  )}
                </Input>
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

export default UserForm;
