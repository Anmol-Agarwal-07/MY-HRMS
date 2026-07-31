import axios, { AxiosError } from "axios";

interface ApiErrorResponse {
  message?: string;
  error?: string;
}

export const getApiErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    const status = axiosError.response?.status;
    const apiMessage =
      axiosError.response?.data?.message || axiosError.response?.data?.error;

    if (apiMessage) return apiMessage;

    switch (status) {
      case 401:
        return "Unauthorized. Please login again.";
      case 403:
        return "You do not have permission to perform this action.";
      case 404:
        return "Requested resource not found.";
      case 500:
        return "Server error. Please try again later.";
      default:
        return "Something went wrong. Please try again.";
    }
  }

  return "Unexpected error occurred.";
};
