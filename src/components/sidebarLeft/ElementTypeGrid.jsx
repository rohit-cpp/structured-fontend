import React from "react";
import { ELEMENT_TYPES } from "../../constants/sidebarLeftConstants";
import ElementButton from "./ElementButton";

/**
 * Grid of element type buttons
 */
const ElementTypeGrid = ({ onAddElement }) => {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-sm text-gray-900">Add Elements</h3>
      <div className="grid grid-cols-2 gap-2">
        {ELEMENT_TYPES.map(({ type, icon, label }) => (
          <ElementButton
            key={type}
            type={type}
            icon={icon}
            label={label}
            onClick={onAddElement}
          />
        ))}
      </div>
    </div>
  );
};

export default ElementTypeGrid;
