/**
 * Constants for email export functionality
 */

// Social media icon URLs (CDN-hosted)
export const SOCIAL_ICON_URLS = {
  facebook: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
  twitter: "https://cdn-icons-png.flaticon.com/512/733/733579.png",
  x: "https://cdn-icons-png.flaticon.com/512/733/733579.png", // Same as Twitter
  instagram: "https://cdn-icons-png.flaticon.com/512/733/733558.png",
  linkedin: "https://cdn-icons-png.flaticon.com/512/733/733561.png",
  youtube: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
  tiktok: "https://cdn-icons-png.flaticon.com/512/3046/3046121.png",
  whatsapp: "https://cdn-icons-png.flaticon.com/512/733/733585.png",
  telegram: "https://cdn-icons-png.flaticon.com/512/2111/2111646.png",
  snapchat: "https://cdn-icons-png.flaticon.com/512/733/733558.png",
  reddit: "https://cdn-icons-png.flaticon.com/512/733/733635.png",
  pinterest: "https://cdn-icons-png.flaticon.com/512/733/733614.png",
  discord: "https://cdn-icons-png.flaticon.com/512/2111/2111370.png",
  threads: "https://cdn-icons-png.flaticon.com/512/733/733558.png",
  default: "https://via.placeholder.com/30",
};

// Email-safe default styles
export const DEFAULT_EMAIL_STYLES = {
  body: {
    margin: "0",
    padding: "0",
    WebkitTextSizeAdjust: "100%",
    msTextSizeAdjust: "100%",
  },
  table: {
    borderCollapse: "collapse",
    msoTableLspace: "0pt",
    msoTableRspace: "0pt",
  },
  image: {
    display: "block",
    border: "0",
    outline: "none",
    textDecoration: "none",
    msInterpolationMode: "bicubic",
  },
};

// DOCTYPE for email compatibility
export const EMAIL_DOCTYPE = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">`;

// Default newsletter settings
export const DEFAULT_NEWSLETTER_SETTINGS = {
  maxWidth: "600px",
  minHeight: "800px",
  backgroundColor: "#f5f5f5",
  newsletterColor: "#ffffff",
  fontFamily: "Arial, sans-serif",
};
