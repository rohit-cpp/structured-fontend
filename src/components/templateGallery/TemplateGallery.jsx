import React from "react";
import { useTemplateFilter } from "../../hooks/useTemplateFilter";
import GalleryHeader from "./GalleryHeader";
import CategoryFilter from "./CategoryFilter";
import TemplateSection from "./TemplateSection";

/**
 * Template Gallery Component
 * Refactored with clean architecture
 */
export default function TemplateGallery() {
  const { selectedCategory, filteredTemplates, handleCategoryChange } =
    useTemplateFilter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6 sm:p-12 font-poppins text-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <GalleryHeader />

        {/* Category Filter */}
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />

        {/* Template Sections */}
        {filteredTemplates.map((section) => (
          <TemplateSection key={section.id} section={section} />
        ))}
      </div>
    </div>
  );
}
