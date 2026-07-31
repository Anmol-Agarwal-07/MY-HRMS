import { useLogin } from "@/hooks/login/useLogin";
import { PATHS } from "@/routes";
import { Formik, type FormikHelpers } from "formik";
import { useNavigate } from "react-router-dom";
import type { LoginFormValues } from "../types";
import { loginFormInitialValues, loginFormValidationSchema } from "@/constants";
import { Button, FormField, Input } from "@/components";
import CheckBox from "@/components/CheckBox";

const { FORGOT_PASSWORD, HOME } = PATHS;

const LoginForm = () => {
  const navigate = useNavigate();
  const { mutate: login, isPending } = useLogin();

  const handleLoginFormSubmit = async (
    values: LoginFormValues,
    { setSubmitting }: FormikHelpers<LoginFormValues>,
  ) => {
    login(values, {
      onSuccess: () => {
        navigate(HOME);
      },
      onSettled: () => {
        setSubmitting(false);
      },
    });
  };

  const handleForgotPasswordClick = () => {
    navigate(FORGOT_PASSWORD);
  };

  return (
    <Formik<LoginFormValues>
      initialValues={loginFormInitialValues}
      validationSchema={loginFormValidationSchema}
      onSubmit={handleLoginFormSubmit}
    >
      {({
        values,
        handleChange,
        handleSubmit,
        dirty,
        isSubmitting,
        isValid,
      }) => (
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-3">
            <FormField name="email" label="Email" required>
              <Input name="email" type="email" placeholder="Enter your email" />
            </FormField>
            <FormField name="password" label="Password" required>
              <Input
                name="password"
                type="password"
                placeholder="Enter your password"
              />
            </FormField>
            <div className="flex justify-between items-center text-sm">
              <CheckBox
                size="sm"
                name="rememberMe"
                label="Remember me"
                checked={values.rememberMe}
                onChange={handleChange}
              />
              <button
                type="button"
                className="text-red-500 font-medium text-sm hover:underline"
                onClick={handleForgotPasswordClick}
              >
                Forgot your Password?
              </button>
            </div>
            <Button
              type="submit"
              disabled={isSubmitting || !dirty || !isValid || isPending}
            >
              LOGIN
            </Button>
          </div>
        </form>
      )}
    </Formik>
  );
};

export default LoginForm;
