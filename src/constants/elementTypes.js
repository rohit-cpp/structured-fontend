import { Type, Image, Link, Minus, Globe, Square } from "lucide-react";

/**
 * Element type configurations
 */
export const ELEMENT_TYPES = [
  {
    type: "shape",
    label: "Shape Block",
    icon: Square,
    description: "Rectangle or Circle shapes",
    classes:
      "bg-white hover:bg-pink-50 hover:border-pink-500 shadow-md hover:shadow-pink-300/60 transition-all duration-200",
    iconColor: "text-pink-600 bg-pink-100",
  },
  {
    type: "text",
    label: "Text Block",
    icon: Type,
    description: "Add editable text content",
    classes:
      "bg-white hover:bg-pink-50 hover:border-pink-500 shadow-md hover:shadow-pink-300/60 transition-all duration-200",
    iconColor: "text-pink-600 bg-pink-100",
  },
  {
    type: "header",
    label: "Header Block",
    icon: Type,
    description: "Add prominent headings",
    classes:
      "bg-white hover:bg-pink-50 hover:border-pink-500 shadow-md hover:shadow-pink-300/60 transition-all duration-200",
    iconColor: "text-purple-600 bg-purple-100",
  },
  {
    type: "image",
    label: "Image Block",
    icon: Image,
    description: "Upload or link images",
    classes:
      "bg-white hover:bg-pink-50 hover:border-pink-500 shadow-md hover:shadow-pink-300/60 transition-all duration-200",
    iconColor: "text-purple-600 bg-purple-100",
  },
  {
    type: "button",
    label: "Button Block",
    icon: Link,
    description: "Interactive call-to-action",
    classes:
      "bg-white hover:bg-pink-50 hover:border-pink-500 shadow-md hover:shadow-pink-300/60 transition-all duration-200",
    iconColor: "text-blue-600 bg-blue-100",
  },
  {
    type: "divider",
    label: "Divider",
    icon: Minus,
    description: "Visual section separator",
    classes:
      "bg-white hover:bg-pink-50 hover:border-pink-500 shadow-md hover:shadow-pink-300/60 transition-all duration-200",
    iconColor: "text-blue-600 bg-blue-100",
  },
  {
    type: "social",
    label: "Social Links",
    icon: Globe,
    classes:
      "bg-white hover:bg-pink-50 hover:border-pink-500 shadow-md hover:shadow-pink-300/60 transition-all duration-200",
    iconColor: "text-pink-600 bg-pink-100",
  },
];
