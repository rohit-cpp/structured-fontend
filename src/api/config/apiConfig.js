import environment from "./environments";

const apiConfig = {
  baseURL: environment.BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: false,
};

export const cloudinaryConfig = {
  cloudName: environment.CLOUDINARY_CLOUD_NAME,
  uploadPreset: environment.CLOUDINARY_UPLOAD_PRESET,
  uploadUrl: `https://api.cloudinary.com/v1_1/${environment.CLOUDINARY_CLOUD_NAME}`,
};

export default apiConfig;
