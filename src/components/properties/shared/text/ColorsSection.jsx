import React from "react";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../ui/accordion";
import { Palette } from "lucide-react";

/**
 * Colors section component
 */
const ColorsSection = ({ element, onStyleChange }) => {
  return (
    <AccordionItem value="colors" className="border-0">
      <AccordionTrigger className="px-4 py-3 bg-purple-50/50 hover:bg-purple-50 border-b">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-purple-600" />
          <span className="font-medium">Colors</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4 pt-2">
          {/* Text Color */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Text Color</Label>
            <div className="flex gap-2">
              <Input
                type="color"
                value={element.styles?.color || "#000000"}
                onChange={(e) => onStyleChange("color", e.target.value)}
                className="w-12 h-10 p-1 cursor-pointer"
              />
              <Input
                type="text"
                value={element.styles?.color || "#000000"}
                onChange={(e) => onStyleChange("color", e.target.value)}
                className="flex-1 font-mono text-sm"
                placeholder="#000000"
              />
            </div>
          </div>

          {/* Background Color */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Background Color</Label>
            <div className="flex gap-2">
              <Input
                type="color"
                value={element.styles?.backgroundColor || "#ffffff"}
                onChange={(e) =>
                  onStyleChange("backgroundColor", e.target.value)
                }
                className="w-12 h-10 p-1 cursor-pointer"
              />
              <Input
                type="text"
                value={element.styles?.backgroundColor || "#ffffff"}
                onChange={(e) =>
                  onStyleChange("backgroundColor", e.target.value)
                }
                className="flex-1 font-mono text-sm"
                placeholder="#ffffff"
              />
            </div>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default ColorsSection;
