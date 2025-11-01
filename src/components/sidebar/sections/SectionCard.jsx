import React from "react";
import { Card, CardContent } from "../../ui/card";
import { Grip, ChevronRight } from "lucide-react";

/**
 * Individual draggable section card
 */
const SectionCard = ({ section }) => {
  return (
    <Card
      className="cursor-grab active:cursor-grabbing hover:shadow-lg transition-all duration-300 bg-white hover:bg-purple-50 border border-purple-200 hover:border-[#c40cd8] transform hover:scale-[1.02] shadow-md"
      draggable
      onDragStart={(e) =>
        e.dataTransfer.setData("sectionDropType", section.type)
      }
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <h5 className="font-semibold text-sm mb-2 truncate text-gray-800">
              {section.name}
            </h5>
            {section.preview}
          </div>
          <div className="flex flex-col items-center gap-2 flex-shrink-0">
            <Grip className="w-4 h-4 text-[#c40cd8]" />
            <ChevronRight className="w-4 h-4 text-[#c40cd8]" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SectionCard;
