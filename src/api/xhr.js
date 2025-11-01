import axios from "axios";
import apiConfig from "./config/apiConfig";
import apiUrls from "./config/apiUrls";
import {
  requestInterceptor,
  requestErrorInterceptor,
} from "./interceptors/requestInterceptor";
import {
  responseInterceptor,
  responseErrorInterceptor,
} from "./interceptors/responseInterceptor";

// Create axios instance
const axiosInstance = axios.create(apiConfig);

// Add request interceptors
axiosInstance.interceptors.request.use(
  requestInterceptor,
  requestErrorInterceptor
);

// Add response interceptors
axiosInstance.interceptors.response.use(
  responseInterceptor,
  responseErrorInterceptor
);

/**
 * Make HTTP request using axios
 * @param {Object} httpOptions - Request configuration
 * @param {string} httpOptions.method - HTTP method (get, post, put, delete)
 * @param {string} httpOptions.url - API endpoint
 * @param {Object} httpOptions.data - Request body data
 * @param {Object} httpOptions.params - Query parameters
 * @param {Object} httpOptions.headers - Additional headers
 * @param {boolean} httpOptions.secure - Whether to include auth token
 * @param {boolean} httpOptions.files - Whether request contains files
 * @param {boolean} httpOptions.csv - Whether response is CSV
 * @returns {Promise} Axios response promise
 */
export default async function request(httpOptions) {
  try {
    // Construct full URL
    const fullUrl = httpOptions.url.startsWith("http")
      ? httpOptions.url
      : `${apiConfig.baseURL}${httpOptions.url}`;

    // Prepare request config
    const config = {
      ...httpOptions,
      url: fullUrl,
    };

    // Make request
    const response = await axiosInstance(config);
    return response;
  } catch (error) {
    // Error handling is done in interceptors
    throw error.response || error;
  }
}

// Export axios instance for direct use if needed
export { axiosInstance };
