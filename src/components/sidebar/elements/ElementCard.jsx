import React from "react";
import { Card, CardContent } from "../../ui/card";
import { Grip } from "lucide-react";

/**
 * Individual draggable element card
 */
const ElementCard = ({ element }) => {
  const Icon = element.icon;

  return (
    <Card
      className={`cursor-grab active:cursor-grabbing transition-all duration-300
        ${element.classes}
        transform hover:scale-[1.02] border-2 border-black rounded-xl`}
      draggable
      onDragStart={(e) => e.dataTransfer.setData("type", element.type)}
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div
            className={`p-3 rounded-lg ${element.iconColor} flex-shrink-0 shadow-sm border border-black/30`}
          >
            <Icon size={22} />
          </div>

          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm truncate text-gray-800">
              {element.label}
            </h4>
            <p className="text-xs text-gray-600 truncate">
              {element.description}
            </p>
          </div>

          <div className="flex-shrink-0">
            <Grip className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ElementCard;
