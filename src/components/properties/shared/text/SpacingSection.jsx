import React from "react";
import { Separator } from "../../../ui/separator";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../ui/accordion";
import { Move } from "lucide-react";
import PaddingControls from "./PaddingControls";
import MarginControls from "./MarginControls";

/**
 * Spacing section component
 */
const SpacingSection = ({ element, onStyleChange }) => {
  const handleSpacingChange = (key, value) => {
    onStyleChange(key, Number(value));
  };

  return (
    <AccordionItem value="spacing" className="border-0">
      <AccordionTrigger className="px-4 py-3 bg-green-50/50 hover:bg-green-50 border-b">
        <div className="flex items-center gap-2">
          <Move className="w-4 h-4 text-green-600" />
          <span className="font-medium">Spacing</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-6 pt-2">
          <PaddingControls
            styles={element.styles}
            onChange={handleSpacingChange}
          />

          <Separator />

          <MarginControls
            styles={element.styles}
            onChange={handleSpacingChange}
          />
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default SpacingSection;
