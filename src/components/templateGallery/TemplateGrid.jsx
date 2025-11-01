import React from "react";
import TemplateCard from "./TemplateCard";

/**
 * Template grid layout component
 */
const TemplateGrid = ({ templates }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {templates.map((template) => (
        <TemplateCard key={template.id} template={template} />
      ))}
    </div>
  );
};

export default TemplateGrid;
