const environments = {
  development: {
    BASE_URL: "http://localhost:3000/api/v1",
    CLOUDINARY_CLOUD_NAME: "dhlex64es",
    CLOUDINARY_UPLOAD_PRESET: "newsletter",
  },
  production: {
    BASE_URL: "https://api.yourproduction.com/api/v1",
    CLOUDINARY_CLOUD_NAME: "dhlex64es",
    CLOUDINARY_UPLOAD_PRESET: "newsletter",
  },
  staging: {
    BASE_URL: "https://api.yourstaging.com/api/v1",
    CLOUDINARY_CLOUD_NAME: "dhlex64es",
    CLOUDINARY_UPLOAD_PRESET: "newsletter",
  },
};

const currentEnv = import.meta.env.REACT_APP_ENV || "development";

export default environments[currentEnv];
