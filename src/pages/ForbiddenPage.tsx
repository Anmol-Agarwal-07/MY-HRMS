import { useNavigate } from "react-router-dom";
import { getFirstAccessiblePath } from "@/permissions/sideMenuPermissions";
import { usePermissions } from "@/permissions/usePermissions";

const ForbiddenPage = () => {
  const navigate = useNavigate();
  const { permissions } = usePermissions();
  const fallbackPath = getFirstAccessiblePath(permissions);

  const handleGoBack = () => {
    navigate(fallbackPath ?? "/Account/Login", { replace: true });
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen">
      <h1 className="text-4xl font-bold mb-4">403 - Access Denied</h1>
      <p className="mb-4">
        You do not have permission to access this page.
      </p>
      <button
        onClick={handleGoBack}
        className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark transition"
      >
        {fallbackPath ? "Go to Home" : "Go to Login"}
      </button>
    </div>
  );
};

export default ForbiddenPage;
