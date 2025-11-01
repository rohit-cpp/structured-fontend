import React from "react";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import { Badge } from "../../../ui/badge";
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
import { Type, Bold, AlignLeft } from "lucide-react";
import {
  FONT_WEIGHTS,
  TEXT_ALIGNMENTS,
} from "../../../../constants/typographyConstants";

import FontSelector from "./FontSelector";
import { parsePixelValue } from "../../../../utils/styleUtils";

/**
 * Typography section component
 */
const TypographySection = ({ element, onStyleChange }) => {
  return (
    <AccordionItem value="typography" className="border-0">
      <AccordionTrigger className="px-4 py-3 bg-emerald-50/50 hover:bg-emerald-50 border-b">
        <div className="flex items-center gap-2">
          <Type className="w-4 h-4 text-emerald-600" />
          <span className="font-medium">Typography</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4 pt-2">
          {/* Font Family */}
          <FontSelector
            value={element.styles?.fontFamily || ""}
            onChange={(value) => onStyleChange("fontFamily", value)}
          />

          {/* Font Size & Weight */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Font Size</Label>
              <div className="flex gap-1 items-center">
                <Input
                  type="number"
                  min="8"
                  value={parsePixelValue(element.styles?.fontSize, 16)}
                  onChange={(e) =>
                    onStyleChange("fontSize", Number(e.target.value))
                  }
                  className="text-sm"
                />
                <Badge variant="outline" className="text-xs">
                  px
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-1">
                <Bold className="w-3 h-3" />
                Weight
              </Label>
              <Select
                value={element.styles?.fontWeight || "400"}
                onValueChange={(value) => onStyleChange("fontWeight", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FONT_WEIGHTS.map((weight) => (
                    <SelectItem key={weight.value} value={weight.value}>
                      {weight.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Line Height */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Line Height</Label>
            <div className="flex gap-1 items-center">
              <Input
                type="number"
                min="0.5"
                step="0.1"
                value={parseFloat(element.styles?.lineHeight) || 1.5}
                onChange={(e) => onStyleChange("lineHeight", e.target.value)}
                className="text-sm"
              />
              <Badge variant="outline" className="text-xs">
                em
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Controls spacing between lines
            </p>
          </div>

          {/* Text Alignment */}
          <div className="space-y-2">
            <Label className="text-sm font-medium flex items-center gap-1">
              <AlignLeft className="w-3 h-3" />
              Text Alignment
            </Label>
            <Select
              value={element.styles?.textAlign || "left"}
              onValueChange={(value) => onStyleChange("textAlign", value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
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

export default TypographySection;
