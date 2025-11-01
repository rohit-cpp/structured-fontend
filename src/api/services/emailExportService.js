import { generateEmailTemplate } from "../utils/emailExport/templateGenerator";

/**
 * Email Export Service
 * Main service for exporting newsletter to email-compatible HTML
 */

/**
 * Export newsletter to email HTML
 */
export const exportToEmailHtml = ({
  elements,
  globalSettings,
  newsletterName,
}) => {
  try {
    return generateEmailTemplate({
      elements,
      globalSettings,
      newsletterName: newsletterName || "Newsletter",
    });
  } catch (error) {
    console.error("Error exporting to email HTML:", error);
    throw new Error("Failed to export newsletter to email HTML");
  }
};

/**
 * Copy email HTML to clipboard
 */
export const copyEmailHtmlToClipboard = async (html) => {
  try {
    await navigator.clipboard.writeText(html);
    return true;
  } catch (error) {
    console.error("Error copying to clipboard:", error);
    return false;
  }
};

/**
 * Download email HTML as file
 */
export const downloadEmailHtml = (html, filename = "newsletter.html") => {
  try {
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  } catch (error) {
    console.error("Error downloading HTML:", error);
    return false;
  }
};

/**
 * Validate newsletter data before export
 */
export const validateNewsletterData = ({ elements, globalSettings }) => {
  const errors = [];

  if (!elements || !Array.isArray(elements)) {
    errors.push("Elements must be an array");
  }

  if (!globalSettings || typeof globalSettings !== "object") {
    errors.push("Global settings must be an object");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export default {
  exportToEmailHtml,
  copyEmailHtmlToClipboard,
  downloadEmailHtml,
  validateNewsletterData,
};
