import { toast } from "react-toastify";

export const handleError = (
  error: unknown,
  defaultMessage = "Something went wrong"
) => {
  const message = error instanceof Error ? error.message : defaultMessage;
  toast.error(message);
  throw error;
};
