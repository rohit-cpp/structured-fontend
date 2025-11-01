import React from "react";
import { Badge } from "../../ui/badge";
import { LayoutTemplate } from "lucide-react";

import SectionCard from "./SectionCard";
import { SECTION_CATEGORIES } from "../../../constants/sidebarConfig";

/**
 * List of all available section templates
 */
const SectionsList = () => {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 px-4 pt-6 pb-4">
        <div className="p-2 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg shadow-md">
          <LayoutTemplate className="w-5 h-5 text-white" />
        </div>
        <h3 className="font-bold text-lg text-gray-800">Sections</h3>
        <Badge
          variant="secondary"
          className="text-xs bg-emerald-100 text-emerald-700 border-emerald-200"
        >
          Pre-built
        </Badge>
      </div>

      {SECTION_CATEGORIES.map((category) => (
        <div key={category.category} className="space-y-3">
          <div className="px-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-gradient-to-r from-[#c40cd8] to-purple-400"></div>
              <h4 className="font-bold text-sm text-gray-700 uppercase tracking-wider">
                {category.category}
              </h4>
              <div className="flex-1 h-px bg-gradient-to-r from-purple-200 to-transparent"></div>
            </div>
          </div>
          <div className="px-4 space-y-3">
            {category.sections.map((section) => (
              <SectionCard key={section.id} section={section} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SectionsList;
