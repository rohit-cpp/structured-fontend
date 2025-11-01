import { useState, useMemo } from "react";
import {
  ALL_CATEGORY,
  TEMPLATE_CATEGORIES,
} from "../constants/templateGalleryData";

/**
 * Custom hook for template filtering with search
 */
export const useTemplateFilter = () => {
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORY.id);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTemplates = useMemo(() => {
    let result =
      selectedCategory === ALL_CATEGORY.id
        ? TEMPLATE_CATEGORIES
        : TEMPLATE_CATEGORIES.filter((cat) => cat.id === selectedCategory);

    // Apply search filter
    if (searchQuery.trim()) {
      result = result
        .map((category) => ({
          ...category,
          templates: category.templates.filter((template) =>
            template.title.toLowerCase().includes(searchQuery.toLowerCase())
          ),
        }))
        .filter((category) => category.templates.length > 0);
    }

    return result;
  }, [selectedCategory, searchQuery]);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const getTotalCount = () => {
    return filteredTemplates.reduce(
      (total, category) => total + category.templates.length,
      0
    );
  };

  return {
    selectedCategory,
    searchQuery,
    filteredTemplates,
    totalCount: getTotalCount(),
    handleCategoryChange,
    handleSearchChange,
  };
};

export default useTemplateFilter;
