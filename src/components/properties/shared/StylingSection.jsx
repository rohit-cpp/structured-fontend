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
 * Reusable Styling Section for Button Properties
 */
const StylingSection = ({ element, onStyleChange }) => {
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
          {/* Font Size */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Font Size (px)</Label>
            <Input
              type="number"
              min="8"
              value={parsePixelValue(element.styles?.fontSize, 14)}
              onChange={(e) => onStyleChange("fontSize", `${e.target.value}px`)}
              className="transition-all duration-200"
            />
          </div>

          {/* Colors */}
          <div className="grid grid-cols-2 gap-3">
            {/* Text Color */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Text Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={element.styles?.color || "#ffffff"}
                  onChange={(e) => onStyleChange("color", e.target.value)}
                  className="w-12 h-10 p-1 cursor-pointer"
                />
                <Input
                  type="text"
                  value={element.styles?.color || "#ffffff"}
                  onChange={(e) => onStyleChange("color", e.target.value)}
                  className="flex-1 font-mono text-sm"
                  placeholder="#ffffff"
                />
              </div>
            </div>

            {/* Background Color */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Background</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={element.styles?.backgroundColor || "#007bff"}
                  onChange={(e) =>
                    onStyleChange("backgroundColor", e.target.value)
                  }
                  className="w-12 h-10 p-1 cursor-pointer"
                />
                <Input
                  type="text"
                  value={element.styles?.backgroundColor || "#007bff"}
                  onChange={(e) =>
                    onStyleChange("backgroundColor", e.target.value)
                  }
                  className="flex-1 font-mono text-sm"
                  placeholder="#007bff"
                />
              </div>
            </div>
          </div>

          {/* Dimensions */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Width (px)</Label>
              <Input
                type="number"
                value={parsePixelValue(element.styles?.width, 120)}
                onChange={(e) => onStyleChange("width", `${e.target.value}px`)}
                className="transition-all duration-200"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Height (px)</Label>
              <Input
                type="number"
                value={parsePixelValue(element.styles?.height, 40)}
                onChange={(e) => onStyleChange("height", `${e.target.value}px`)}
                className="transition-all duration-200"
              />
            </div>
          </div>

          {/* Border Radius */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Border Radius (px)</Label>
            <Input
              type="number"
              value={parsePixelValue(element.styles?.borderRadius, 4)}
              onChange={(e) =>
                onStyleChange("borderRadius", `${e.target.value}px`)
              }
              className="transition-all duration-200"
            />
          </div>

          {/* Text Alignment */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Text Alignment</Label>
            <Select
              value={element.styles?.textAlign || "center"}
              onValueChange={(value) => onStyleChange("textAlign", value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select alignment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="left">Left</SelectItem>
                <SelectItem value="center">Center</SelectItem>
                <SelectItem value="right">Right</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default StylingSection;
