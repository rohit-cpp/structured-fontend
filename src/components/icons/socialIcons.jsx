import React from "react";
import {
  FaFacebook,
  FaYoutube,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaTelegram,
  FaWeixin,
  FaSnapchat,
  FaReddit,
  FaLinkedin,
  FaPinterest,
  FaDiscord,
  FaQuora,
} from "react-icons/fa";
import { FaXTwitter, FaThreads } from "react-icons/fa6";
import { Globe } from "lucide-react";

/**
 * Get icon component based on platform name
 */
export const getIconComponent = (platform) => {
  switch (platform.toLowerCase()) {
    case "facebook":
      return <FaFacebook className="w-6 h-6" />;
    case "youtube":
      return <FaYoutube className="w-6 h-6" />;
    case "instagram":
      return <FaInstagram className="w-6 h-6" />;
    case "tiktok":
      return <FaTiktok className="w-6 h-6" />;
    case "whatsapp":
      return <FaWhatsapp className="w-6 h-6" />;
    case "telegram":
      return <FaTelegram className="w-6 h-6" />;
    case "wechat":
    case "douyin":
      return <FaWeixin className="w-6 h-6" />;
    case "x":
    case "twitter":
      return <FaXTwitter className="w-6 h-6" />;
    case "snapchat":
      return <FaSnapchat className="w-6 h-6" />;
    case "reddit":
      return <FaReddit className="w-6 h-6" />;
    case "linkedin":
      return <FaLinkedin className="w-6 h-6" />;
    case "pinterest":
      return <FaPinterest className="w-6 h-6" />;
    case "threads":
      return <FaThreads className="w-6 h-6" />;
    case "discord":
      return <FaDiscord className="w-6 h-6" />;
    case "quora":
      return <FaQuora className="w-6 h-6" />;
    default:
      return <Globe className="w-6 h-6" />;
  }
};
