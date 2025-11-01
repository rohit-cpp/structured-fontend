import React from "react";

/**
 * Sidebar section categories with preview components
 */
export const SECTION_CATEGORIES = [
  {
    category: "Basic Layouts",
    sections: [
      {
        id: "header-text",
        name: "Header + Text",
        type: "header-text",
        preview: (
          <div className="p-2 bg-gradient-to-b from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg space-y-1.5 shadow-sm">
            <div className="h-4 bg-gradient-to-r from-blue-400 to-blue-500 w-3/4 mx-auto rounded shadow-sm"></div>
            <div className="h-8 bg-gradient-to-r from-gray-400 to-gray-500 w-full rounded shadow-sm"></div>
          </div>
        ),
      },
      {
        id: "header-text-divider",
        name: "Header + Text + Divider",
        type: "header-text-divider",
        preview: (
          <div className="p-2 bg-gradient-to-b from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg space-y-1.5 shadow-sm">
            <div className="h-4 bg-gradient-to-r from-blue-400 to-blue-500 w-3/4 mx-auto rounded shadow-sm"></div>
            <div className="h-8 bg-gradient-to-r from-gray-400 to-gray-500 w-full rounded shadow-sm"></div>
            <div className="border-t-2 border-gray-500 w-full"></div>
          </div>
        ),
      },
      {
        id: "header-text-button",
        name: "Header + Text + Button",
        type: "header-text-button",
        preview: (
          <div className="p-2 bg-gradient-to-b from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg space-y-1.5 shadow-sm">
            <div className="h-4 bg-gradient-to-r from-blue-400 to-blue-500 w-3/4 mx-auto rounded shadow-sm"></div>
            <div className="h-6 bg-gradient-to-r from-gray-400 to-gray-500 w-full rounded shadow-sm"></div>
            <div className="h-5 w-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded mx-auto shadow-sm"></div>
          </div>
        ),
      },
      {
        id: "image-text",
        name: "Image + Text",
        type: "image-text",
        preview: (
          <div className="p-2 bg-gradient-to-b from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg space-y-1.5 shadow-sm">
            <div className="h-12 bg-gradient-to-r from-emerald-400 to-emerald-500 w-full rounded shadow-sm"></div>
            <div className="h-6 bg-gradient-to-r from-gray-400 to-gray-500 w-full rounded shadow-sm"></div>
          </div>
        ),
      },
      {
        id: "image-header-text",
        name: "Image + Header + Text",
        type: "image-header-text",
        preview: (
          <div className="p-2 bg-gradient-to-b from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg space-y-1.5 shadow-sm">
            <div className="h-12 bg-gradient-to-r from-emerald-400 to-emerald-500 w-full rounded shadow-sm"></div>
            <div className="h-4 bg-gradient-to-r from-blue-400 to-blue-500 w-3/4 mx-auto rounded shadow-sm"></div>
            <div className="h-6 bg-gradient-to-r from-gray-400 to-gray-500 w-full rounded shadow-sm"></div>
          </div>
        ),
      },
    ],
  },
];
