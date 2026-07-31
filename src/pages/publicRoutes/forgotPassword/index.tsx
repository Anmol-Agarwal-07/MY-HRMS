import { PublicFormWrapper } from "@/components";
import ForgotPasswordForm from "./components/ForgotPasswordForm";

const ForgotPassword = () => {
  return (
    <PublicFormWrapper
      FormComponent={ForgotPasswordForm}
      heading="Forgot Password"
      subHeading="Enter your registered email to reset your password"
    />
  );
};

export default ForgotPassword;
