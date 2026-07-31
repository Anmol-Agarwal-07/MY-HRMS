import {
  type FallbackProps,
  ErrorBoundary as ReactErrorBoundary,
} from "react-error-boundary";
import { PATHS } from "@/routes";
import { useNavigate } from "react-router-dom";

const FallbackUI = ({ error, resetErrorBoundary }: FallbackProps) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen bg-gray-50 text-gray-800 px-4">
      <h1 className="text-4xl font-bold mb-4">Something went wrong</h1>
      <p className="mb-2">Oops! An unexpected error occurred.</p>
      <pre className="bg-gray-100 text-red-600 p-2 rounded mb-4 overflow-auto">
        {error instanceof Error ? error.stack : String(error)}
      </pre>
      <div className="flex gap-4">
        <button
          onClick={resetErrorBoundary}
          className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark transition"
        >
          Try Again
        </button>
        <button
          onClick={() => navigate(PATHS.HOME)}
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition"
        >
          Go Home
        </button>
      </div>
    </div>
  );
};

const ErrorBoundaryWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <ReactErrorBoundary
      FallbackComponent={FallbackUI}
      onReset={() => {
        window.location.reload();
      }}
    >
      {children}
    </ReactErrorBoundary>
  );
};

export default ErrorBoundaryWrapper;
