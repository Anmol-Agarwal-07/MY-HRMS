import { useForgotPassword } from "@/hooks/forgotPassword/useForgotPassword";
import { PATHS } from "@/routes";
import { Formik, type FormikHelpers } from "formik";
import { useNavigate } from "react-router-dom";
import type { ForgotPasswordFormValues } from "../types";
import {
  forgotPasswordInitialValues,
  forgotPasswordValidation,
} from "@/constants";
import { Button, FormField, Input } from "@/components";

const { LOGIN } = PATHS;

const ForgotPasswordForm = () => {
  const navigate = useNavigate();
  const { mutate: forgotPassword, isPending } = useForgotPassword();

  const handleOnSubmit = async (
    values: ForgotPasswordFormValues,
    { setSubmitting }: FormikHelpers<ForgotPasswordFormValues>,
  ) => {
    forgotPassword(values.email, {
      onSettled: () => {
        setSubmitting(false);
      },
    });
  };

  const onBackToLogin = () => {
    navigate(LOGIN);
  };

  return (
    <Formik<ForgotPasswordFormValues>
      initialValues={forgotPasswordInitialValues}
      validationSchema={forgotPasswordValidation}
      onSubmit={handleOnSubmit}
    >
      {({ handleSubmit, isValid, dirty, isSubmitting }) => (
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-3">
            <FormField name="email" label="Email" required>
              <Input name="email" type="email" placeholder="Enter your email" />
            </FormField>
            <Button
              sx={{ marginTop: "16px" }}
              type="submit"
              disabled={!isValid || !dirty || isSubmitting || isPending}
            >
              SEND TO EMAIL
            </Button>
            <button
              disabled={isSubmitting}
              type="button"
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

export default ForgotPasswordForm;
