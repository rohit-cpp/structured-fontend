import React from "react";

/**
 * Single element button component
 */
const ElementButton = ({ type, icon: Icon, label, onClick }) => {
  return (
    <button
      onClick={() => onClick(type)}
      className="p-3 border rounded-md hover:bg-gray-50 flex flex-col items-center transition-colors duration-200 hover:border-blue-300 hover:shadow-sm"
    >
      <Icon className="w-5 h-5 mb-1 text-gray-700" />
      <span className="text-xs text-gray-600">{label}</span>
    </button>
  );
};

export default ElementButton;
