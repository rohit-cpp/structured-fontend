import TokenManager from "../utils/tokenManager";

export const requestInterceptor = (config) => {
  const token = TokenManager.getToken();

  console.log("Request Interceptor - Token:", token);

  // Add authorization header if token exists and endpoint requires security
  if (config.secure && token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Handle multipart/form-data
  if (config.files) {
    config.headers["Content-Type"] = "multipart/form-data";
  }

  // Handle CSV accept header
  if (config.csv) {
    config.headers.Accept = "text/csv";
  }

  // Remove custom properties that shouldn't be sent to axios
  delete config.secure;
  delete config.files;
  delete config.csv;

  return config;
};

export const requestErrorInterceptor = (error) => {
  console.error("Request Error Interceptor:", error);
  return Promise.reject(error);
};
