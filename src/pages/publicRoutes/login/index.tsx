import { PublicFormWrapper } from "@/components";
import LoginForm from "./components/LoginForm";

const Login = () => {
  return (
    <PublicFormWrapper
      FormComponent={LoginForm}
      heading="Welcome Back"
      subHeading="Enter your email and password to access your account"
    />
  );
};

export default Login;
