/**
 * Pre-built section templates configuration
 */

export const SECTION_TEMPLATES = {
  "header-text": [
    { type: "header", content: "Section Header" },
    { type: "text", content: "This is the text content for this section." },
  ],

  "header-text-divider": [
    { type: "header", content: "Section Header" },
    { type: "text", content: "This is the text content for this section." },
    { type: "divider", content: "" },
  ],

  "header-text-button": [
    { type: "header", content: "Call to Action" },
    {
      type: "text",
      content: "Here's some compelling text to encourage action.",
    },
    { type: "button", content: "Take Action", link: "#" },
  ],

  "image-text": [
    { type: "image", content: "" },
    { type: "text", content: "Description text for the image above." },
  ],

  "image-header-text": [
    { type: "image", content: "" },
    { type: "header", content: "Featured Content" },
    {
      type: "text",
      content: "Detailed description of the featured content above.",
    },
  ],

  "header-divider-text-image": [
    { type: "header", content: "Header" },
    { type: "divider", content: "" },
    { type: "text", content: "Text content." },
    { type: "image", content: "" },
  ],

  "image-header-text-button": [
    { type: "image", content: "" },
    { type: "header", content: "Featured Content" },
    {
      type: "text",
      content: "Detailed description of the featured content above.",
    },
    { type: "button", content: "Learn More", link: "#" },
  ],

  "header-text-image-button": [
    { type: "header", content: "Header" },
    { type: "text", content: "Text content." },
    { type: "image", content: "" },
    { type: "button", content: "Button Text", link: "#" },
  ],

  "header-image-text-social": [
    { type: "header", content: "Header" },
    { type: "image", content: "" },
    { type: "text", content: "Text content." },
    {
      type: "social",
      content: "",
      icons: [
        { id: 1, platform: "facebook", url: "https://facebook.com" },
        { id: 2, platform: "twitter", url: "https://twitter.com" },
        { id: 3, platform: "instagram", url: "https://instagram.com" },
      ],
    },
  ],

  "image-header-divider-text": [
    { type: "image", content: "" },
    { type: "header", content: "Header" },
    { type: "divider", content: "" },
    { type: "text", content: "Text content." },
  ],

  "header-text-divider-image-button": [
    { type: "header", content: "Header" },
    { type: "text", content: "Text content." },
    { type: "divider", content: "" },
    { type: "image", content: "" },
    { type: "button", content: "Button Text", link: "#" },
  ],

  "header-text-social-button": [
    { type: "header", content: "Header" },
    { type: "text", content: "Text content." },
    {
      type: "social",
      content: "",
      icons: [
        { id: 1, platform: "facebook", url: "https://facebook.com" },
        { id: 2, platform: "twitter", url: "https://twitter.com" },
        { id: 3, platform: "instagram", url: "https://instagram.com" },
      ],
    },
    { type: "button", content: "Button Text", link: "#" },
  ],

  "image-image-header-text": [
    { type: "image", content: "" },
    { type: "image", content: "" },
    { type: "header", content: "Header" },
    { type: "text", content: "Text content." },
  ],

  "header-divider-image-text-button-social": [
    { type: "header", content: "Header" },
    { type: "divider", content: "" },
    { type: "image", content: "" },
    { type: "text", content: "Text content." },
    { type: "button", content: "Button Text", link: "#" },
    {
      type: "social",
      content: "",
      icons: [
        { id: 1, platform: "facebook", url: "https://facebook.com" },
        { id: 2, platform: "twitter", url: "https://twitter.com" },
        { id: 3, platform: "instagram", url: "https://instagram.com" },
      ],
    },
  ],

  "header-text-image-image-divider-button": [
    { type: "header", content: "Header" },
    { type: "text", content: "Text content." },
    { type: "image", content: "" },
    { type: "image", content: "" },
    { type: "divider", content: "" },
    { type: "button", content: "Button Text", link: "#" },
  ],

  "header-image-divider-text-social-button": [
    { type: "header", content: "Header" },
    { type: "image", content: "" },
    { type: "divider", content: "" },
    { type: "text", content: "Text content." },
    {
      type: "social",
      content: "",
      icons: [
        { id: 1, platform: "facebook", url: "https://facebook.com" },
        { id: 2, platform: "twitter", url: "https://twitter.com" },
        { id: 3, platform: "instagram", url: "https://instagram.com" },
      ],
    },
    { type: "button", content: "Button Text", link: "#" },
  ],
};

export const DEFAULT_SOCIAL_ICONS = [
  { id: 1, platform: "facebook", url: "https://facebook.com" },
  { id: 2, platform: "twitter", url: "https://twitter.com" },
  { id: 3, platform: "instagram", url: "https://instagram.com" },
];
