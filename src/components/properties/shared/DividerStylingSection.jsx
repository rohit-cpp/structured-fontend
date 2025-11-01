import React from "react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { Palette } from "lucide-react";
import { parsePixelValue } from "../../../utils/styleUtils";

/**
 * Divider-specific Styling Section
 */
const DividerStylingSection = ({ element, onStyleChange }) => {
  return (
    <AccordionItem value="styling" className="border-0">
      <AccordionTrigger className="px-4 py-3 bg-purple-50/50 hover:bg-purple-50 border-b">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-purple-600" />
          <span className="font-medium">Styling</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4 pt-2">
          {/* Thickness */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Thickness (px)</Label>
            <Input
              type="number"
              min="1"
              value={parsePixelValue(element.styles?.height, 2)}
              onChange={(e) => onStyleChange("height", `${e.target.value}px`)}
              className="transition-all duration-200"
            />
          </div>

          {/* Border Width */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Border Width (px)</Label>
            <Input
              type="number"
              min="0"
              value={parsePixelValue(element.styles?.borderBottomWidth, 2)}
              onChange={(e) =>
                onStyleChange("borderBottomWidth", `${e.target.value}px`)
              }
              className="transition-all duration-200"
            />
          </div>

          {/* Border Style */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Border Style</Label>
            <Select
              value={element.styles?.borderBottomStyle || "solid"}
              onValueChange={(value) =>
                onStyleChange("borderBottomStyle", value)
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select style" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="solid">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-0.5 bg-gray-600"></div>
                    Solid
                  </div>
                </SelectItem>
                <SelectItem value="dotted">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-0.5 bg-gray-600 border-dotted border-t-2 border-gray-600"></div>
                    Dotted
                  </div>
                </SelectItem>
                <SelectItem value="dashed">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-0.5 bg-gray-600 border-dashed border-t-2 border-gray-600"></div>
                    Dashed
                  </div>
                </SelectItem>
                <SelectItem value="double">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-1 border-double border-t-4 border-gray-600"></div>
                    Double
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Color */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Color</Label>
            <div className="flex gap-2">
              <Input
                type="color"
                value={element.styles?.backgroundColor || "#d1d5db"}
                onChange={(e) =>
                  onStyleChange("backgroundColor", e.target.value)
                }
                className="w-12 h-10 p-1 cursor-pointer"
              />
              <Input
                type="text"
                value={element.styles?.backgroundColor || "#d1d5db"}
                onChange={(e) =>
                  onStyleChange("backgroundColor", e.target.value)
                }
                className="flex-1 font-mono text-sm"
                placeholder="#d1d5db"
              />
            </div>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default DividerStylingSection;
