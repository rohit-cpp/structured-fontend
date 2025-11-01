import {
  ERROR_MESSAGES,
  HTTP_STATUS_CODES,
} from "../../constants/apiConstants";
import TokenManager from "../utils/tokenManager";

export const errorInterceptor = (error) => {
  if (!error.response) {
    // Network error
    return Promise.reject({
      message: ERROR_MESSAGES.NETWORK_ERROR,
      error,
    });
  }

  const { status, data } = error.response;

  switch (status) {
    case HTTP_STATUS_CODES.UNAUTHORIZED:
      // Clear tokens and redirect to login
      if (data?.message === "Invalid or missing JWT token") {
        TokenManager.clearAll();
        // Optionally redirect to login
        // window.location.replace('/login');
      }
      return Promise.reject({
        message: ERROR_MESSAGES.UNAUTHORIZED,
        error: data,
      });

    case HTTP_STATUS_CODES.FORBIDDEN:
      return Promise.reject({
        message: ERROR_MESSAGES.FORBIDDEN,
        error: data,
      });

    case HTTP_STATUS_CODES.NOT_FOUND:
      return Promise.reject({
        message: ERROR_MESSAGES.NOT_FOUND,
        error: data,
      });

    case HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR:
      return Promise.reject({
        message: ERROR_MESSAGES.SERVER_ERROR,
        error: data,
      });

    default:
      return Promise.reject({
        message: data?.message || "An error occurred",
        error: data,
      });
  }
};
