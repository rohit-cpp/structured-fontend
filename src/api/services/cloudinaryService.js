import axios from "axios";
import { cloudinaryConfig } from "../config/apiConfig";
import apiUrls from "../config/apiUrls";

class CloudinaryService {
  /**
   * Upload image to Cloudinary
   * @param {File} file - Image file
   * @returns {Promise}
   */
  async uploadImage(file) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", cloudinaryConfig.uploadPreset);

    try {
      const response = await axios.post(
        apiUrls.cloudinaryImageUpload(cloudinaryConfig.cloudName),
        formData
      );

      return {
        secure_url: response.data.secure_url,
        public_id: response.data.public_id,
        ...response.data,
      };
    } catch (error) {
      console.error("Cloudinary image upload error:", error);
      throw error;
    }
  }

  /**
   * Upload JSON data to Cloudinary as raw file
   * @param {Object} data - JSON data to upload
   * @returns {Promise}
   */
  async uploadRawData(data) {
    const blob = new Blob([JSON.stringify(data)], {
      type: "application/json",
    });

    const formData = new FormData();
    formData.append("file", blob);
    formData.append("upload_preset", cloudinaryConfig.uploadPreset);
    formData.append("public_id", `newsletter_${Date.now()}`);
    formData.append("resource_type", "raw");

    try {
      const response = await axios.post(
        apiUrls.cloudinaryRawUpload(cloudinaryConfig.cloudName),
        formData
      );

      if (response.data.secure_url) {
        return response.data.secure_url;
      } else {
        throw new Error("Upload failed - no secure URL returned");
      }
    } catch (error) {
      console.error("Cloudinary raw upload error:", error);
      throw error;
    }
  }

  /**
   * Upload thumbnail image
   * @param {string} dataUrl - Data URL of the image
   * @returns {Promise}
   */
  async uploadThumbnail(dataUrl) {
    const blob = await fetch(dataUrl).then((r) => r.blob());

    const formData = new FormData();
    formData.append("file", blob);
    formData.append("upload_preset", cloudinaryConfig.uploadPreset);

    try {
      const response = await axios.post(
        apiUrls.cloudinaryImageUpload(cloudinaryConfig.cloudName),
        formData
      );

      return {
        secure_url: response.data.secure_url,
        public_id: response.data.public_id,
      };
    } catch (error) {
      console.error("Cloudinary thumbnail upload error:", error);
      throw error;
    }
  }

  /**
   * Fetch data from Cloudinary URL
   * @param {string} url - Cloudinary URL
   * @returns {Promise}
   */
  async fetchFromCloudinary(url) {
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error("Error fetching from Cloudinary:", error);
      throw error;
    }
  }
}

export default new CloudinaryService();
