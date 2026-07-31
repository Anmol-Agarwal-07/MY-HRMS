import { useResetPassword } from "@/hooks/resetPassword/useResetPassword";
import { useQueryParams } from "@/hooks/useQueryParams";
import { PATHS } from "@/routes";
import { Formik, type FormikHelpers } from "formik";
import { useNavigate } from "react-router-dom";
import type { ResetPasswordFormValues } from "../types";
import {
  resetPasswordInitialValues,
  resetPasswordValidations,
} from "@/constants";
import { Button, FormField, Input } from "@/components";

const { LOGIN } = PATHS;

const ResetPasswordForm = () => {
  const navigate = useNavigate();
  const { mutate: resetPassword, isPending } = useResetPassword();
  const token = useQueryParams().get("token");
  const email = useQueryParams().get("email");

  const handleOnSubmit = (
    values: ResetPasswordFormValues,
    { setSubmitting }: FormikHelpers<ResetPasswordFormValues>,
  ) => {
    if (!email || !token) return;

    resetPassword(
      {
        token,
        email,
        password: values.createPassword,
      },
      {
        onSuccess: () => {
          navigate(LOGIN);
        },
        onSettled: () => {
          setSubmitting(false);
        },
      },
    );
  };

  const onBackToLogin = () => {
    navigate(LOGIN);
  };

  return (
    <Formik<ResetPasswordFormValues>
      initialValues={resetPasswordInitialValues}
      validationSchema={resetPasswordValidations}
      onSubmit={handleOnSubmit}
    >
      {({ handleSubmit, isValid, dirty, isSubmitting }) => (
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-3">
            <FormField name="createPassword" label="Password" required>
              <Input
                name="createPassword"
                type="password"
                placeholder="Enter your password"
              />
            </FormField>

            <FormField name="confirmPassword" label="Confirm Password" required>
              <Input
                name="confirmPassword"
                type="password"
                placeholder="Confirm your password"
              />
            </FormField>

            <Button
              type="submit"
              disabled={!isValid || !dirty || isSubmitting || isPending}
            >
              SUBMIT
            </Button>

            <button
              type="button"
              disabled={isSubmitting || isPending}
              onClick={onBackToLogin}
              className="hover:underline text-sm"
            >
              Back to login
            </button>
          </div>
        </form>
      )}
    </Formik>
  );
};

export default ResetPasswordForm;
