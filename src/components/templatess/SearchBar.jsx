import React from "react";

/**
 * Search bar component
 */
const SearchBar = ({ value, onChange }) => {
  return (
    <div className="mb-6">
      <div className="relative max-w-md group">
        <svg
          className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 
            text-gray-400 group-focus-within:text-[#f51398] transition-colors duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search templates..."
          className="w-full pl-12 pr-4 py-3 rounded-xl 
            bg-white shadow-md outline-none border-2 border-gray-200
            placeholder-gray-400 text-gray-800 font-medium
            focus:ring-2 focus:ring-offset-2 focus:border-transparent
            focus:ring-[#f51398] focus:ring-offset-[#2001fd] 
            group-hover:border-[#f51398] transition-all duration-300"
        />
      </div>
    </div>
  );
};

export default SearchBar;
