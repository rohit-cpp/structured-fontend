import { STORAGE_KEYS } from "../../constants/storageKeys";
import { DEFAULT_WORK_ID } from "../../constants/apiConstants";
import StorageHelper from "./storageHelper";

class TokenManager {
  /**
   * Get access token (alias for getToken)
   * @returns {string|null} Access token
   */
  static getAccessToken() {
    return StorageHelper.get(STORAGE_KEYS.AUTH_TOKEN);
  }

  /**
   * Get token (alias for getAccessToken)
   * @returns {string|null} Access token
   */
  static getToken() {
    return this.getAccessToken();
  }

  /**
   * Set access token
   * @param {string} token - Access token
   * @returns {boolean} Success status
   */
  static setAccessToken(token) {
    return StorageHelper.set(STORAGE_KEYS.AUTH_TOKEN, token);
  }

  /**
   * Set token (alias for setAccessToken)
   * @param {string} token - Access token
   * @returns {boolean} Success status
   */
  static setToken(token) {
    return this.setAccessToken(token);
  }

  /**
   * Get refresh token
   * @returns {string|null} Refresh token
   */
  static getRefreshToken() {
    return StorageHelper.get(STORAGE_KEYS.REFRESH_TOKEN);
  }

  /**
   * Set refresh token
   * @param {string} token - Refresh token
   * @returns {boolean} Success status
   */
  static setRefreshToken(token) {
    return StorageHelper.set(STORAGE_KEYS.REFRESH_TOKEN, token);
  }

  /**
   * Remove token
   */
  static removeToken() {
    StorageHelper.remove(STORAGE_KEYS.AUTH_TOKEN);
  }

  /**
   * Remove refresh token
   */
  static removeRefreshToken() {
    StorageHelper.remove(STORAGE_KEYS.REFRESH_TOKEN);
  }

  /**
   * Clear all tokens
   */
  static clearTokens() {
    StorageHelper.remove(STORAGE_KEYS.AUTH_TOKEN);
    StorageHelper.remove(STORAGE_KEYS.REFRESH_TOKEN);
  }

  /**
   * Clear all tokens and storage (alias for clearAll)
   */
  static clearAll() {
    this.clearTokens();
    StorageHelper.clear();
  }

  /**
   * Check if user is authenticated
   * @returns {boolean} Authentication status
   */
  static isAuthenticated() {
    return !!this.getAccessToken();
  }

  /**
   * Get work ID (user identifier)
   * @returns {string} Work ID
   */
  static getWorkId() {
    return StorageHelper.get(STORAGE_KEYS.WORK_ID) || DEFAULT_WORK_ID;
  }

  /**
   * Set work ID
   * @param {string} workId - Work ID
   * @returns {boolean} Success status
   */
  static setWorkId(workId) {
    return StorageHelper.set(STORAGE_KEYS.WORK_ID, workId);
  }

  /**
   * Get workspace ID (alias for getWorkId)
   * @returns {string|null} Workspace ID
   */
  static getWorkspaceId() {
    return StorageHelper.get(STORAGE_KEYS.SELECTED_WORKSPACE);
  }

  /**
   * Set workspace ID
   * @param {string} workspaceId - Workspace ID
   * @returns {boolean} Success status
   */
  static setWorkspaceId(workspaceId) {
    return StorageHelper.set(STORAGE_KEYS.SELECTED_WORKSPACE, workspaceId);
  }
}

export default TokenManager;
