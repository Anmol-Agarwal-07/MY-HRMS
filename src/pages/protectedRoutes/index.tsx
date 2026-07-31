import { Outlet, Navigate } from "react-router-dom";
import { getBearerToken } from "@/appSingleton/authSingleton";
import { PATHS } from "@/routes";
import { DashboardLayout } from "@/components";
import { Suspense } from "react";
import { Loader } from "@/components";

const PrivateLayout = () => {
  const token = getBearerToken();

  if (!token) {
    return <Navigate to={PATHS.LOGIN} replace />;
  }

  return (
    <Suspense
      fallback={
        <div className="w-screen h-screen">
          <Loader />
        </div>
      }
    >
      <DashboardLayout>
        <Outlet />
      </DashboardLayout>
    </Suspense>
  );
};

export default PrivateLayout;
