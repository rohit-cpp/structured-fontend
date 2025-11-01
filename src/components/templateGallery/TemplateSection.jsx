import React from "react";
import TemplateGrid from "./TemplateGrid";

/**
 * Template section component (category with templates)
 */
const TemplateSection = ({ section }) => {
  return (
    <section className="mb-20">
      {/* Section Header */}
      <div className="mb-8">
        <h2
          className="text-3xl sm:text-4xl font-black mb-2
            bg-gradient-to-r from-[#f51398] via-[#c40cd8] to-[#2001fd] 
            bg-clip-text text-transparent inline-block"
        >
          {section.category}
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-[#f51398] via-[#c40cd8] to-[#2001fd] rounded-full mt-2"></div>
      </div>

      {/* Templates Grid */}
      <TemplateGrid templates={section.templates} />
    </section>
  );
};

export default TemplateSection;
