import React from "react";
import { Card, CardContent } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Blocks } from "lucide-react";

import ElementCard from "./ElementCard";
import { ELEMENT_TYPES } from "../../../constants/elementTypes";

/**
 * List of all draggable elements
 */
const ElementsList = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 px-4 pt-6">
        <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md">
          <Blocks className="w-5 h-5 text-white" />
        </div>
        <h3 className="font-bold text-lg text-gray-800">Elements</h3>
        <Badge
          variant="secondary"
          className="text-xs bg-blue-100 text-blue-700 border-blue-200"
        >
          Drag & Drop
        </Badge>
      </div>

      <div className="px-4 space-y-4">
        {ELEMENT_TYPES.map((element) => (
          <ElementCard key={element.type} element={element} />
        ))}
      </div>
    </div>
  );
};

export default ElementsList;
