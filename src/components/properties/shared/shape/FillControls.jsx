import React from "react";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select";
import {
  FILL_TYPES,
  DEFAULT_GRADIENT,
} from "../../../../constants/shapePropertiesConstants";
import { parsePixelValue } from "../../../../utils/styleUtils";

/**
 * Fill controls - solid, linear gradient, radial gradient
 */
const FillControls = ({
  styles,
  onFillTypeChange,
  onColorChange,
  onGradientChange,
}) => {
  const fillType = styles?.fillType || "solid";

  return (
    <div className="space-y-3">
      {/* Fill Type Selector */}
      <div className="space-y-2">
        <Label className="text-xs text-gray-600">Fill Type</Label>
        <Select value={fillType} onValueChange={onFillTypeChange}>
          <SelectTrigger className="h-8 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {FILL_TYPES.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Solid Color */}
      {(!fillType || fillType === "solid") && (
        <div className="flex gap-2">
          <Input
            type="color"
            value={styles?.backgroundColor || "#3b82f6"}
            onChange={(e) => onColorChange("backgroundColor", e.target.value)}
            className="w-12 h-8 p-1 rounded cursor-pointer"
          />
          <Input
            type="text"
            value={styles?.backgroundColor || "#3b82f6"}
            onChange={(e) => onColorChange("backgroundColor", e.target.value)}
            className="flex-1 h-8 text-xs font-mono"
            placeholder="#3b82f6"
          />
        </div>
      )}

      {/* Linear Gradient */}
      {fillType === "linear" && (
        <div className="space-y-3">
          <div>
            <Label className="text-xs text-gray-600">Start Color</Label>
            <div className="flex gap-2 mt-1">
              <Input
                type="color"
                value={
                  styles?.gradientStartColor || DEFAULT_GRADIENT.startColor
                }
                onChange={(e) =>
                  onGradientChange("gradientStartColor", e.target.value)
                }
                className="w-12 h-8 p-1 rounded cursor-pointer"
              />
              <Input
                type="text"
                value={
                  styles?.gradientStartColor || DEFAULT_GRADIENT.startColor
                }
                onChange={(e) =>
                  onGradientChange("gradientStartColor", e.target.value)
                }
                className="flex-1 h-8 text-xs font-mono"
              />
            </div>
          </div>
          <div>
            <Label className="text-xs text-gray-600">End Color</Label>
            <div className="flex gap-2 mt-1">
              <Input
                type="color"
                value={styles?.gradientEndColor || DEFAULT_GRADIENT.endColor}
                onChange={(e) =>
                  onGradientChange("gradientEndColor", e.target.value)
                }
                className="w-12 h-8 p-1 rounded cursor-pointer"
              />
              <Input
                type="text"
                value={styles?.gradientEndColor || DEFAULT_GRADIENT.endColor}
                onChange={(e) =>
                  onGradientChange("gradientEndColor", e.target.value)
                }
                className="flex-1 h-8 text-xs font-mono"
              />
            </div>
          </div>
          <div>
            <Label className="text-xs text-gray-600">Direction (deg)</Label>
            <Input
              type="number"
              value={parsePixelValue(styles?.gradientDirection, 0)}
              onChange={(e) =>
                onGradientChange("gradientDirection", `${e.target.value}deg`)
              }
              className="h-8 text-xs mt-1"
              min="0"
              max="360"
            />
          </div>
        </div>
      )}

      {/* Radial Gradient */}
      {fillType === "radial" && (
        <div className="space-y-3">
          <div>
            <Label className="text-xs text-gray-600">Center Color</Label>
            <div className="flex gap-2 mt-1">
              <Input
                type="color"
                value={
                  styles?.gradientStartColor || DEFAULT_GRADIENT.startColor
                }
                onChange={(e) =>
                  onGradientChange("gradientStartColor", e.target.value)
                }
                className="w-12 h-8 p-1 rounded cursor-pointer"
              />
              <Input
                type="text"
                value={
                  styles?.gradientStartColor || DEFAULT_GRADIENT.startColor
                }
                onChange={(e) =>
                  onGradientChange("gradientStartColor", e.target.value)
                }
                className="flex-1 h-8 text-xs font-mono"
              />
            </div>
          </div>
          <div>
            <Label className="text-xs text-gray-600">Edge Color</Label>
            <div className="flex gap-2 mt-1">
              <Input
                type="color"
                value={styles?.gradientEndColor || DEFAULT_GRADIENT.endColor}
                onChange={(e) =>
                  onGradientChange("gradientEndColor", e.target.value)
                }
                className="w-12 h-8 p-1 rounded cursor-pointer"
              />
              <Input
                type="text"
                value={styles?.gradientEndColor || DEFAULT_GRADIENT.endColor}
                onChange={(e) =>
                  onGradientChange("gradientEndColor", e.target.value)
                }
                className="flex-1 h-8 text-xs font-mono"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FillControls;
