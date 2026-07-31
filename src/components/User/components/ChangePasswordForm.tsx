import { Formik, type FormikHelpers } from "formik";
import * as Yup from "yup";
import { FormField, Input } from "@/components";
import { Box, Stack } from "@mui/material";
import { getUserId } from "@/appSingleton/authSingleton";
import { useChangePassword } from "@/hooks/changePassword/useChangePassword";
import FormLayout from "@/components/FormLayout";

interface ChangePasswordFormValues {
  oldPassword: string;
  newPassword: string;
}

interface ChangePasswordFormProps {
  open: boolean;
  setIsChangePasswordOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const changePasswordInitialValues: ChangePasswordFormValues = {
  oldPassword: "",
  newPassword: "",
};

const changePasswordValidationSchema = Yup.object({
  oldPassword: Yup.string().required("Old password is required"),
  newPassword: Yup.string()
    .required("New password is required")
    .min(6, "Password must be at least 6 characters"),
});

const ChangePasswordForm = ({
  open,
  setIsChangePasswordOpen,
}: ChangePasswordFormProps) => {
  const userId = getUserId();
  const { mutate: changePassword, isPending } = useChangePassword();
  const changePasswordFormId = "change-password";

  return (
    <Formik<ChangePasswordFormValues>
      initialValues={changePasswordInitialValues}
      validationSchema={changePasswordValidationSchema}
      onSubmit={(
        values,
        { setSubmitting, resetForm }: FormikHelpers<ChangePasswordFormValues>,
      ) => {
        if (!userId) {
          alert("Session expired. Please login again.");
          setSubmitting(false);
          return;
        }
        changePassword(
          { id: userId, ...values },
          {
            onSuccess: () => {
              resetForm();
              setIsChangePasswordOpen(false);
            },
            onSettled: () => {
              setSubmitting(false);
            },
          },
        );
      }}
    >
      {({ handleSubmit, dirty, isSubmitting, isValid }) => (
        <FormLayout
          open={open}
          title="Change Password"
          onClose={() => setIsChangePasswordOpen(false)}
          submitText="Update"
          disableSubmit={!dirty || !isValid}
          loading={isSubmitting || isPending}
          formId={changePasswordFormId}
        >
          <Box
            component="form"
            id={changePasswordFormId}
            onSubmit={handleSubmit}
          >
            <Stack spacing={2}>
              <FormField name="oldPassword" label="Old Password" required>
                <Input
                  name="oldPassword"
                  type="password"
                  placeholder="Enter old password"
                />
              </FormField>
              <FormField name="newPassword" label="New Password" required>
                <Input
                  name="newPassword"
                  type="password"
                  placeholder="Enter new password"
                />
              </FormField>
            </Stack>
          </Box>
        </FormLayout>
      )}
    </Formik>
  );
};

export default ChangePasswordForm;
