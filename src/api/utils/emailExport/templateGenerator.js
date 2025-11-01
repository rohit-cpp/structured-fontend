// import { getInlineStyles } from "./styleConverter";

// import {
//   EMAIL_DOCTYPE,
//   DEFAULT_NEWSLETTER_SETTINGS,
//   DEFAULT_EMAIL_STYLES,
// } from "../../constants/emailExportConstants";
import {
  DEFAULT_EMAIL_STYLES,
  DEFAULT_NEWSLETTER_SETTINGS,
  EMAIL_DOCTYPE,
} from "../../../constants/emailExportConstants";
import { getInlineStyles, renderElement } from "../../../utils";

/**
 * Email HTML template generation
 */

/**
 * Generate email-safe body styles
 */
const getBodyStyles = (globalSettings) => {
  return getInlineStyles({
    ...DEFAULT_EMAIL_STYLES.body,
    backgroundColor:
      globalSettings.newsletterColor ||
      DEFAULT_NEWSLETTER_SETTINGS.newsletterColor,
    fontFamily:
      globalSettings.fontFamily || DEFAULT_NEWSLETTER_SETTINGS.fontFamily,
    minHeight:
      globalSettings.minHeight || DEFAULT_NEWSLETTER_SETTINGS.minHeight,
  });
};

/**
 * Generate email-safe table wrapper styles
 */
const getTableWrapperStyles = (globalSettings) => {
  return getInlineStyles({
    ...DEFAULT_EMAIL_STYLES.table,
    maxWidth: globalSettings.maxWidth || DEFAULT_NEWSLETTER_SETTINGS.maxWidth,
    width: "100%",
    margin: "0 auto",
  });
};

/**
 * Wrap element HTML in table row
 */
const wrapInTableRow = (elementHtml, align = "center") => {
  return `
    <tr>
      <td align="${align}" style="padding: 10px 20px;">
        ${elementHtml}
      </td>
    </tr>
  `;
};

/**
 * Generate content HTML from elements
 */
export const generateContentHtml = (elements) => {
  if (!elements || !Array.isArray(elements)) return "";

  return elements
    .map((element) => {
      const elementHtml = renderElement(element);
      if (!elementHtml) return "";

      const alignment = element.styles?.textAlign || "center";
      return wrapInTableRow(elementHtml, alignment);
    })
    .filter(Boolean)
    .join("\n");
};

/**
 * Generate complete email HTML template
 */
export const generateEmailTemplate = ({
  elements,
  globalSettings,
  newsletterName = "Newsletter",
}) => {
  const bodyStyles = getBodyStyles(globalSettings);
  const tableWrapperStyles = getTableWrapperStyles(globalSettings);
  const contentHtml = generateContentHtml(elements);
  const backgroundColor =
    globalSettings.backgroundColor ||
    DEFAULT_NEWSLETTER_SETTINGS.backgroundColor;

  return `${EMAIL_DOCTYPE}
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>${newsletterName}</title>
  <!--[if mso]>
  <style type="text/css">
    table {border-collapse: collapse; border-spacing: 0; border: none; margin: 0;}
    div, td {padding: 0;}
    div {margin: 0 !important;}
  </style>
  <![endif]-->
</head>
<body style="${bodyStyles}">
  <center style="width: 100%; background-color: ${backgroundColor};">
    <div style="max-width: ${
      globalSettings.maxWidth || DEFAULT_NEWSLETTER_SETTINGS.maxWidth
    }; margin: 0 auto;">
      <!--[if mso]>
      <table align="center" border="0" cellpadding="0" cellspacing="0" style="${tableWrapperStyles}">
      <tr>
      <td>
      <![endif]-->
      <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="${tableWrapperStyles}">
        ${contentHtml}
      </table>
      <!--[if mso]>
      </td>
      </tr>
      </table>
      <![endif]-->
    </div>
  </center>
</body>
</html>`;
};
