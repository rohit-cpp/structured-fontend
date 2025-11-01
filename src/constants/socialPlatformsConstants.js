/**
 * Social platforms configuration constants
 */

export const SOCIAL_PLATFORMS = [
  { value: "facebook", label: "Facebook", color: "#1877F2" },
  { value: "youtube", label: "YouTube", color: "#FF0000" },
  { value: "instagram", label: "Instagram", color: "#E4405F" },
  { value: "tiktok", label: "TikTok", color: "#000000" },
  { value: "whatsapp", label: "WhatsApp", color: "#25D366" },
  { value: "telegram", label: "Telegram", color: "#0088CC" },
  { value: "wechat", label: "WeChat", color: "#07C160" },
  { value: "twitter", label: "X / Twitter", color: "#000000" },
  { value: "x", label: "X", color: "#000000" },
  { value: "snapchat", label: "Snapchat", color: "#FFFC00" },
  { value: "reddit", label: "Reddit", color: "#FF4500" },
  { value: "linkedin", label: "LinkedIn", color: "#0A66C2" },
  { value: "pinterest", label: "Pinterest", color: "#BD081C" },
  { value: "threads", label: "Threads", color: "#000000" },
  { value: "discord", label: "Discord", color: "#5865F2" },
  { value: "quora", label: "Quora", color: "#B92B27" },
];

export const DEFAULT_SOCIAL_ICON = {
  platform: "facebook",
  url: "",
};

export const DEFAULT_SOCIAL_STYLES = {
  iconColor: "#666666",
  textAlign: "center",
  gap: "8px",
};

/**
 * Get platform info by value
 */
export const getPlatformInfo = (platformValue) => {
  return SOCIAL_PLATFORMS.find((p) => p.value === platformValue);
};
