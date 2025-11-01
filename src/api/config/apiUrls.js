const apiUrls = {
  // Template endpoints
  templates: "/templates",
  templateById: (id) => `/templates/${id}`,
  templatesByWorkId: (workId) => `/templates/work/${workId}`,

  // Cloudinary endpoints
  cloudinaryImageUpload: (cloudName) =>
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
  cloudinaryRawUpload: (cloudName) =>
    `https://api.cloudinary.com/v1_1/${cloudName}/raw/upload`,
};

export default apiUrls;
