import { createRoot } from "react-dom/client";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { ToastContainer } from "react-toastify";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "react-toastify/dist/ReactToastify.css";

import { theme } from "./themes";
import { routes } from "./routes";
import ErrorBoundaryWrapper from "./components/ErrorBoundary";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const router = createBrowserRouter(routes);

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ErrorBoundaryWrapper>
        <RouterProvider router={router} />
      </ErrorBoundaryWrapper>
      <ToastContainer
        position="top-right"
        autoClose={3100}
        pauseOnHover
        draggable
        theme="light"
      />
    </ThemeProvider>
  </QueryClientProvider>,
);
