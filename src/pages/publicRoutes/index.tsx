import { getBearerToken } from "@/appSingleton/authSingleton";
import { PATHS } from "@/routes";
import { Navigate, Outlet } from "react-router-dom";

const { HOME } = PATHS;

export default function PublicRoute() {
  const bearerToken = getBearerToken();

  if (bearerToken) {
    return <Navigate to={HOME} replace />;
  }

  return <Outlet />;
}
