import React from "react";
import { Label } from "../../../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../ui/accordion";
import { Palette } from "lucide-react";
import { TEXT_ALIGNMENTS } from "../../../../constants/propertyPanelConstants";
import IconColorControl from "./IconColorControl";
import IconSpacingControl from "./IconSpacingControl";

/**
 * Social styling section component
 */
const SocialStylingSection = ({ element, onStyleChange }) => {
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
          {/* Icon Color */}
          <IconColorControl
            value={element.styles?.iconColor}
            onChange={(value) => onStyleChange("iconColor", value)}
          />

          {/* Alignment */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Alignment</Label>
            <Select
              value={element.styles?.textAlign || "center"}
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

          {/* Icon Spacing */}
          <IconSpacingControl
            value={element.styles?.gap}
            onChange={(value) => onStyleChange("gap", value)}
          />
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default SocialStylingSection;
