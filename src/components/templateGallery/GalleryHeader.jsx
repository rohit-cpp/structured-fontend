import React from "react";

/**
 * Gallery header component
 */
const GalleryHeader = () => {
  return (
    <div className="text-center mb-16">
      <h1
        className="text-5xl sm:text-6xl font-black mb-3
          bg-gradient-to-r from-[#f51398] via-[#c40cd8] to-[#2001fd] 
          bg-clip-text text-transparent tracking-tight leading-tight"
      >
        Template Gallery
      </h1>
      <p className="mt-6 text-xl font-medium text-gray-600 max-w-2xl mx-auto">
        Choose a design to start crafting your masterpiece
      </p>
    </div>
  );
};

export default GalleryHeader;
