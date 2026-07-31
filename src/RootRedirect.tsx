import { Navigate } from "react-router-dom";
import { getBearerToken } from "./appSingleton/authSingleton";
import { PATHS } from "./routes";

const RootRedirect = () => {
  const token = getBearerToken();
  return <Navigate to={token ? PATHS.HOME : PATHS.LOGIN} replace />;
};

export default RootRedirect;
