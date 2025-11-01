import { getInlineStyles } from "./styleConverter";
import {
  getSocialIconUrl,
  getSocialIconAlt,
  isValidSocialIcon,
} from "./socialIcons";

/**
 * HTML renderers for different element types
 */

/**
 * Render header element
 */
export const renderHeader = (element) => {
  const styles = getInlineStyles(element.styles);
  return `<h2 style="${styles}">${element.content || ""}</h2>`;
};

/**
 * Render text element
 */
export const renderText = (element) => {
  const styles = getInlineStyles(element.styles);
  return `<p style="${styles}">${element.content || ""}</p>`;
};

/**
 * Render image element
 */
export const renderImage = (element) => {
  if (!element.content) return "";

  const styles = getInlineStyles({
    ...element.styles,
    display: "block",
    maxWidth: "100%",
    height: "auto",
    border: "0",
    outline: "none",
  });

  return `<img src="${element.content}" alt="${
    element.alt || "Newsletter image"
  }" style="${styles}" />`;
};

/**
 * Render button element
 */
export const renderButton = (element) => {
  const styles = getInlineStyles({
    ...element.styles,
    display: "inline-block",
    textDecoration: "none",
    textAlign: "center",
  });

  const href = element.link || "#";
  const content = element.content || "Button";

  return `<a href="${href}" style="${styles}" target="_blank" rel="noopener noreferrer">${content}</a>`;
};

/**
 * Render divider element
 */
export const renderDivider = (element) => {
  const styles = getInlineStyles({
    width: "100%",
    height: element.styles?.height || "2px",
    backgroundColor: element.styles?.backgroundColor || "#d1d5db",
    border: "none",
    margin: "20px 0",
  });

  return `<div style="${styles}"></div>`;
};

/**
 * Render social icons element
 */
export const renderSocial = (element) => {
  if (
    !element.icons ||
    !Array.isArray(element.icons) ||
    element.icons.length === 0
  ) {
    return "";
  }

  const containerStyles = getInlineStyles({
    textAlign: element.styles?.textAlign || "center",
    padding: "20px 0",
  });

  const iconHtml = element.icons
    .filter(isValidSocialIcon)
    .map((icon) => {
      const iconLinkStyles = getInlineStyles({
        display: "inline-block",
        margin: "0 5px",
        textDecoration: "none",
      });

      const iconImgStyles = getInlineStyles({
        display: "block",
        width: "30px",
        height: "30px",
        border: "0",
      });

      return `
        <a href="${
          icon.url
        }" style="${iconLinkStyles}" target="_blank" rel="noopener noreferrer">
          <img 
            src="${getSocialIconUrl(icon.platform)}" 
            width="30" 
            height="30" 
            alt="${getSocialIconAlt(icon.platform)}" 
            style="${iconImgStyles}" 
          />
        </a>
      `;
    })
    .join("");

  return `<div style="${containerStyles}">${iconHtml}</div>`;
};

/**
 * Render shape element (as colored div)
 */
export const renderShape = (element) => {
  const styles = getInlineStyles({
    ...element.styles,
    width: element.styles?.width || "100px",
    height: element.styles?.height || "100px",
  });

  return `<div style="${styles}"></div>`;
};

/**
 * Route element to appropriate renderer
 */
export const renderElement = (element) => {
  if (!element || !element.type) return "";

  switch (element.type) {
    case "header":
      return renderHeader(element);
    case "text":
      return renderText(element);
    case "image":
      return renderImage(element);
    case "button":
      return renderButton(element);
    case "divider":
      return renderDivider(element);
    case "social":
      return renderSocial(element);
    case "shape":
      return renderShape(element);
    default:
      return "";
  }
};
