import React from "react";
import { Label } from "../../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import { Shapes } from "lucide-react";
import { IMAGE_SHAPES } from "../../../constants/imageShapeConstants";
import {
  getShapeBorderRadius,
  getShapeClipPath,
} from "../../../utils/imageShapeUtils";

/**
 * Image shape selection section
 */
const ImageShapeSection = ({ element, onShapeChange }) => {
  return (
    <AccordionItem value="shape" className="border-0">
      <AccordionTrigger className="px-4 py-3 bg-indigo-50/50 hover:bg-indigo-50 border-b">
        <div className="flex items-center gap-2">
          <Shapes className="w-4 h-4 text-indigo-600" />
          <span className="font-medium">Image Shape & Sizing</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label className="text-sm font-medium">Shape</Label>
            <Select
              value={element.styles?.shapeType || "rectangle"}
              onValueChange={onShapeChange}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a shape" />
              </SelectTrigger>
              <SelectContent>
                {IMAGE_SHAPES.map((shape) => (
                  <SelectItem key={shape.value} value={shape.value}>
                    {shape.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Shape Preview */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Preview</Label>
            <div
              className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-indigo-200 border mx-auto"
              style={{
                borderRadius: getShapeBorderRadius(
                  element.styles?.shapeType,
                  element.styles
                ),
                clipPath: getShapeClipPath(element.styles?.shapeType),
              }}
            />
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default ImageShapeSection;
