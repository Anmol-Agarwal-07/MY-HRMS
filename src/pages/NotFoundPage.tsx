import { useNavigate } from "react-router-dom";
import { PATHS } from "@/routes";

const NotFoundPage = () => {
  const navigate = useNavigate();
  const handleGoHome = () => {
    navigate(PATHS.HOME);
  };
  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen">
      <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
      <p className="mb-4">The page you are looking for does not exist.</p>
      <button
        onClick={handleGoHome}
        className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark transition"
      >
        Go Home
      </button>
    </div>
  );
};

export default NotFoundPage;
