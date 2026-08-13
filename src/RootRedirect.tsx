import { Navigate } from "react-router-dom";
import { Loader } from "@/components";
import { getBearerToken } from "./appSingleton/authSingleton";
import { useCurrentUser } from "./hooks/users/useCurrentUser";
import { getFirstAccessiblePath } from "./permissions/sideMenuPermissions";
import { PATHS } from "@/paths";

const RootRedirect = () => {
  const token = getBearerToken();
  const { data: user, isLoading } = useCurrentUser();

  if (!token) {
    return <Navigate to={PATHS.LOGIN} replace />;
  }

  if (isLoading) {
    return <Loader />;
  }

  const landingPath =
    getFirstAccessiblePath(user?.permissions) ?? PATHS.FORBIDDEN;

  return <Navigate to={landingPath} replace />;
};

export default RootRedirect;
