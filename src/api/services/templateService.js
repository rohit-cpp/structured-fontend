import request from "../xhr";
import apiUrls from "../config/apiUrls";
import TokenManager from "../utils/tokenManager";

class TemplateService {
  /**
   * Create a new template
   * @param {Object} templateData - Template data
   * @returns {Promise}
   */
  async createTemplate(templateData) {
    const workId = TokenManager.getWorkspaceId() || "USER-12345";

    return request({
      method: "post",
      url: apiUrls.templates,
      data: {
        name: templateData.name,
        cloudinaryUrl: templateData.cloudinaryUrl,
        workId: workId,
        previewImageUrl: templateData.previewImageUrl || "",
      },
      secure: true,
    });
  }

  /**
   * Get all templates for current workspace
   * @returns {Promise}
   */
  async getTemplatesByWorkId() {
    const workId = TokenManager.getWorkspaceId() || "USER-12345";

    return request({
      method: "get",
      url: apiUrls.templatesByWorkId(workId),
      secure: true,
    });
  }

  /**
   * Get a single template by ID
   * @param {string} templateId - Template ID
   * @returns {Promise}
   */
  async getTemplateById(templateId) {
    return request({
      method: "get",
      url: apiUrls.templateById(templateId),
      secure: true,
    });
  }

  /**
   * Update an existing template
   * @param {string} templateId - Template ID
   * @param {Object} updates - Update data
   * @returns {Promise}
   */
  async updateTemplate(templateId, updates) {
    return request({
      method: "put",
      url: apiUrls.templateById(templateId),
      data: updates,
      secure: true,
    });
  }

  /**
   * Delete a template
   * @param {string} templateId - Template ID
   * @returns {Promise}
   */
  async deleteTemplate(templateId) {
    return request({
      method: "delete",
      url: apiUrls.templateById(templateId),
      secure: true,
    });
  }
}

export default new TemplateService();
