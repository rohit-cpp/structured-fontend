import React from "react";

/**
 * Individual template card component
 */
const TemplateCard = ({ template }) => {
  return (
    <div
      className="
        group
        bg-white rounded-xl overflow-hidden
        border border-gray-200
        shadow-sm
        h-80
        transition-all duration-500 ease-in-out
        relative
        hover:h-auto
        hover:shadow-[0_8px_40px_rgba(245,19,152,0.25),0_0_60px_rgba(196,12,216,0.15)]
        hover:z-20
        hover:scale-[1.02]
        hover:border-transparent
      "
    >
      <a
        href={template.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full flex-col"
      >
        {/* Image Container */}
        <div className="flex-1 overflow-hidden min-h-0 bg-gray-100">
          <img
            src={template.placeholderUrl}
            alt={template.title}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        {/* Title - Always visible at bottom */}
        <div className="p-5 bg-gradient-to-r from-[#f51398] via-[#c40cd8] to-[#2001fd] relative">
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
          <h3
            className="text-lg font-bold text-white text-center relative z-10
              tracking-tight leading-tight"
          >
            {template.title}
          </h3>
        </div>
      </a>
    </div>
  );
};

export default TemplateCard;
