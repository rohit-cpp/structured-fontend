import React from "react";
import { Label } from "../../../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select";
import { getGroupedFonts } from "../../../../constants/typographyConstants";

/**
 * Font family selector with categories
 */
const FontSelector = ({ value, onChange }) => {
  const groupedFonts = getGroupedFonts();

  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">Font Family</Label>
      <Select value={value || ""} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select a font" />
        </SelectTrigger>
        <SelectContent className="max-h-96">
          {Object.entries(groupedFonts).map(([category, fonts]) => (
            <div key={category}>
              <div className="px-2 py-1 text-xs font-semibold text-muted-foreground bg-muted/50 sticky top-0">
                {category}
              </div>
              {fonts.map((font) => (
                <SelectItem key={font.value} value={font.value}>
                  <span style={{ fontFamily: font.value }}>{font.display}</span>
                </SelectItem>
              ))}
            </div>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default FontSelector;
