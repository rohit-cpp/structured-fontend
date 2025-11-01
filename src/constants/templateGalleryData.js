/**
 * Template gallery data configuration
 */

export const TEMPLATE_CATEGORIES = [
  {
    id: "real-estate",
    category: "Real Estate",
    color: "bg-green-500",
    templates: [
      {
        id: "new-property",
        title: "New Property Listing (Email)",
        type: "email",
        placeholderUrl: "/NewProperty.png",
        link: "https://email-newsletter-tan.vercel.app/?template=https%3A%2F%2Fres.cloudinary.com%2Fdhlex64es%2Fraw%2Fupload%2Fv1758865040%2Fnewsletter_1758865041034",
      },
      {
        id: "limited-time-offer",
        title: "Limited-Time Offer (Email)",
        type: "email",
        placeholderUrl: "/LimitedTimeOffer1.png",
        link: "https://email-newsletter-tan.vercel.app/?template=https%3A%2F%2Fres.cloudinary.com%2Fdhlex64es%2Fraw%2Fupload%2Fv1759128968%2Fnewsletter_1759128967504",
      },
      {
        id: "monthly-newsletter-1",
        title: "Monthly Newsletter (Email)",
        type: "email",
        placeholderUrl: "/MonthlyNewsletter.png",
        link: "https://email-newsletter-tan.vercel.app/?template=https%3A%2F%2Fres.cloudinary.com%2Fdhlex64es%2Fraw%2Fupload%2Fv1758868499%2Fnewsletter_1758868500757",
      },
      {
        id: "monthly-newsletter-2",
        title: "Monthly Newsletter (Email)",
        type: "email",
        placeholderUrl: "/MonthlyNewsletter2.png",
        link: "https://email-newsletter-tan.vercel.app/?template=https%3A%2F%2Fres.cloudinary.com%2Fdhlex64es%2Fraw%2Fupload%2Fv1759140278%2Fnewsletter_1759140278076",
      },
    ],
  },
  {
    id: "financial-services",
    category: "Financial Services",
    color: "bg-indigo-500",
    templates: [
      {
        id: "product-promo",
        title: "Product Promo (Email)",
        type: "email",
        placeholderUrl: "/Financial_Services_ProductPromo.png",
        link: "https://email-newsletter-tan.vercel.app/?template=https%3A%2F%2Fres.cloudinary.com%2Fdhlex64es%2Fraw%2Fupload%2Fv1759127286%2Fnewsletter_1759127285080",
      },
      {
        id: "educational-drip",
        title: "Educational Drip Campaign (Email)",
        type: "email",
        placeholderUrl: "/Financial_Services_EducationDrip.png",
        link: "https://email-newsletter-tan.vercel.app/?template=https%3A%2F%2Fres.cloudinary.com%2Fdhlex64es%2Fraw%2Fupload%2Fv1759217959%2Fnewsletter_1759217958602",
      },
      {
        id: "payment-reminder",
        title: "Payment Reminder (Email)",
        type: "email",
        placeholderUrl: "/Financial_Services_PaymentReminder.png",
        link: "https://email-newsletter-tan.vercel.app/?template=https%3A%2F%2Fres.cloudinary.com%2Fdhlex64es%2Fraw%2Fupload%2Fv1759312040%2Fnewsletter_1759312042153",
      },
    ],
  },
  // Add all other categories following the same pattern...
  // (I'll provide a shortened version for brevity, but you should include all)
];

export const ALL_CATEGORY = {
  id: "all",
  category: "All",
  label: "All Templates",
};

/**
 * Get all unique categories
 */
export const getAllCategories = () => {
  return [ALL_CATEGORY, ...TEMPLATE_CATEGORIES];
};

/**
 * Get templates by category
 */
export const getTemplatesByCategory = (categoryId) => {
  if (categoryId === ALL_CATEGORY.id) {
    return TEMPLATE_CATEGORIES;
  }

  return TEMPLATE_CATEGORIES.filter((cat) => cat.id === categoryId);
};

/**
 * Get total template count
 */
export const getTotalTemplateCount = () => {
  return TEMPLATE_CATEGORIES.reduce(
    (total, category) => total + category.templates.length,
    0
  );
};
