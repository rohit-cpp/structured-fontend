import React from "react";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import { Badge } from "../../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select";
import { BORDER_STYLES } from "../../../../constants/shapePropertiesConstants";
import { parsePixelValue } from "../../../../utils/styleUtils";

/**
 * Border controls component
 */
const BorderControls = ({ styles, onStyleChange, onColorChange }) => {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        <div>
          <Label className="text-xs text-gray-600">Width</Label>
          <Input
            type="number"
            value={parsePixelValue(styles?.borderWidth, 0)}
            onChange={(e) =>
              onStyleChange("borderWidth", `${e.target.value}px`)
            }
            className="h-8 text-xs"
            min="0"
            max="20"
          />
        </div>
        <div className="col-span-2">
          <Label className="text-xs text-gray-600">Style</Label>
          <Select
            value={styles?.borderStyle || "solid"}
            onValueChange={(value) => onStyleChange("borderStyle", value)}
          >
            <SelectTrigger className="h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {BORDER_STYLES.map((style) => (
                <SelectItem key={style.value} value={style.value}>
                  {style.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label className="text-xs text-gray-600">Border Color</Label>
        <div className="flex gap-2 mt-1">
          <Input
            type="color"
            value={styles?.borderColor || "#000000"}
            onChange={(e) => onColorChange("borderColor", e.target.value)}
            className="w-12 h-8 p-1 rounded cursor-pointer"
          />
          <Input
            type="text"
            value={styles?.borderColor || "#000000"}
            onChange={(e) => onColorChange("borderColor", e.target.value)}
            className="flex-1 h-8 text-xs font-mono"
          />
        </div>
      </div>
    </div>
  );
};

export default BorderControls;
