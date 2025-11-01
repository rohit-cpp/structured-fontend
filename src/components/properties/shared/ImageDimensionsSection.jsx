import React from "react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Badge } from "../../ui/badge";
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
import { Move } from "lucide-react";
import {
  OBJECT_FIT_OPTIONS,
  DEFAULT_IMAGE_DIMENSIONS,
} from "../../../constants/imageShapeConstants";
import { parsePixelValue } from "../../../utils/styleUtils";
import { TEXT_ALIGNMENTS } from "../../../constants/propertyPanelConstants";

/**
 * Image dimensions and layout section
 */
const ImageDimensionsSection = ({ element, onStyleChange }) => {
  return (
    <AccordionItem value="layout" className="border-0">
      <AccordionTrigger className="px-4 py-3 bg-purple-50/50 hover:bg-purple-50 border-b">
        <div className="flex items-center gap-2">
          <Move className="w-4 h-4 text-purple-600" />
          <span className="font-medium">Dimensions & Layout</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4 pt-2">
          {/* Size Controls */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Width</Label>
              <div className="flex gap-1 items-center">
                <Input
                  type="number"
                  value={parsePixelValue(
                    element.styles?.width,
                    DEFAULT_IMAGE_DIMENSIONS.width
                  )}
                  onChange={(e) =>
                    onStyleChange("width", `${e.target.value}px`)
                  }
                  className="text-sm"
                />
                <Badge variant="outline" className="text-xs">
                  px
                </Badge>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Height</Label>
              <div className="flex gap-1 items-center">
                <Input
                  type="number"
                  value={parsePixelValue(
                    element.styles?.height,
                    DEFAULT_IMAGE_DIMENSIONS.height
                  )}
                  onChange={(e) =>
                    onStyleChange("height", `${e.target.value}px`)
                  }
                  className="text-sm"
                />
                <Badge variant="outline" className="text-xs">
                  px
                </Badge>
              </div>
            </div>
          </div>

          {/* Object Fit */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Image Fit</Label>
            <Select
              value={element.styles?.objectFit || "contain"}
              onValueChange={(value) => onStyleChange("objectFit", value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select fit type" />
              </SelectTrigger>
              <SelectContent>
                {OBJECT_FIT_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Alignment */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Alignment</Label>
            <Select
              value={element.styles?.textAlign || "left"}
              onValueChange={(value) => onStyleChange("textAlign", value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select alignment" />
              </SelectTrigger>
              <SelectContent>
                {TEXT_ALIGNMENTS.map((align) => (
                  <SelectItem key={align.value} value={align.value}>
                    {align.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default ImageDimensionsSection;
