import React from "react";
import {
  getAllCategories,
  ALL_CATEGORY,
} from "../../constants/templateGalleryData";

/**
 * Category filter pills component
 */
const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  const categories = getAllCategories();

  const getButtonClasses = (categoryId) => {
    const isSelected = selectedCategory === categoryId;

    return `px-8 py-3 rounded-full font-semibold 
      transition-all duration-300 ${
        isSelected
          ? "bg-gradient-to-r from-[#f51398] via-[#c40cd8] to-[#2001fd] text-white shadow-[0_4px_20px_rgba(196,12,216,0.4)] scale-105"
          : "bg-white text-gray-700 border border-gray-300 hover:border-[#c40cd8] hover:scale-105 hover:shadow-md"
      }`;
  };

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-16 pb-8 border-b border-gray-200">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={getButtonClasses(category.id)}
        >
          {category.label || category.category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
