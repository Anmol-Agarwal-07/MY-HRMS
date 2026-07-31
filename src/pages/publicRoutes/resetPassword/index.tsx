import { PublicFormWrapper } from "@/components";
import ResetPasswordForm from "./components/ResetPasswordForm";

const ResetPassword = () => {
  return (
    <PublicFormWrapper
      FormComponent={ResetPasswordForm}
      heading="Create Password"
      subHeading="Create and confirm your password"
    />
  );
};

export default ResetPassword;
