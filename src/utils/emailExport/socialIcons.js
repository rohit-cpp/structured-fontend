import { SOCIAL_ICON_URLS } from "../../constants/emailExportConstants";

/**
 * Social icon utilities for email export
 */

/**
 * Get CDN URL for social media icon
 */
export const getSocialIconUrl = (platform) => {
  if (!platform) return SOCIAL_ICON_URLS.default;

  const normalizedPlatform = platform.toLowerCase().trim();
  return SOCIAL_ICON_URLS[normalizedPlatform] || SOCIAL_ICON_URLS.default;
};

/**
 * Validate social icon data
 */
export const isValidSocialIcon = (icon) => {
  return icon && icon.platform && icon.url;
};

/**
 * Get alt text for social icon
 */
export const getSocialIconAlt = (platform) => {
  return `${platform.charAt(0).toUpperCase() + platform.slice(1)} icon`;
};
