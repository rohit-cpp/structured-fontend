export const responseInterceptor = (response) => {
  // You can modify the response here if needed
  return response;
};

export const responseErrorInterceptor = (error) => {
  console.error("Response Error Interceptor:", error);

  // Handle specific error status codes
  if (error.response) {
    const { status, data } = error.response;

    switch (status) {
      case 401:
        // Handle unauthorized - redirect to login
        console.error("Unauthorized access - redirecting to login");
        // window.location.href = '/login';
        break;
      case 403:
        console.error("Forbidden - insufficient permissions");
        break;
      case 404:
        console.error("Resource not found");
        break;
      case 500:
        console.error("Server error");
        break;
      default:
        console.error("Error:", data?.message || "An error occurred");
    }
  }

  return Promise.reject(error);
};
