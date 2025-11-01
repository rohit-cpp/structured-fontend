import React from "react";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import { Button } from "../../../ui/button";
import { useTextShadow } from "../../../../hooks/useTextShadow";
import { parsePixelValue } from "../../../../utils/styleUtils";

/**
 * Text shadow controls component
 */
const TextShadowControls = ({ element, onStyleChange }) => {
  const { hasShadow, toggleShadow, updateShadowProperty } = useTextShadow(
    element,
    onStyleChange
  );

  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Text Shadow</Label>

      {/* Shadow Toggle */}
      <div className="flex items-center gap-2">
        <Button
          onClick={toggleShadow}
          className={`flex-1 ${
            hasShadow
              ? "bg-purple-500 text-white hover:bg-purple-600"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {hasShadow ? "Remove Shadow" : "Add Shadow"}
        </Button>
      </div>

      {/* Shadow Controls - show only if shadow is enabled */}
      {hasShadow && (
        <div className="space-y-3 pl-4 border-l-2 border-purple-200">
          {/* Shadow Offset X */}
          <div className="space-y-1">
            <Label className="text-xs font-medium">Horizontal Offset</Label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="-20"
                max="20"
                step="1"
                value={parsePixelValue(element.styles?.shadowOffsetX, 2)}
                onChange={(e) =>
                  updateShadowProperty("shadowOffsetX", e.target.value)
                }
                className="flex-1 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-xs text-gray-600 w-8">
                {parsePixelValue(element.styles?.shadowOffsetX, 2)}px
              </span>
            </div>
          </div>

          {/* Shadow Offset Y */}
          <div className="space-y-1">
            <Label className="text-xs font-medium">Vertical Offset</Label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="-20"
                max="20"
                step="1"
                value={parsePixelValue(element.styles?.shadowOffsetY, 2)}
                onChange={(e) =>
                  updateShadowProperty("shadowOffsetY", e.target.value)
                }
                className="flex-1 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-xs text-gray-600 w-8">
                {parsePixelValue(element.styles?.shadowOffsetY, 2)}px
              </span>
            </div>
          </div>

          {/* Shadow Blur Radius */}
          <div className="space-y-1">
            <Label className="text-xs font-medium">Blur Radius</Label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="20"
                step="1"
                value={parsePixelValue(element.styles?.shadowBlurRadius, 4)}
                onChange={(e) =>
                  updateShadowProperty("shadowBlurRadius", e.target.value)
                }
                className="flex-1 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-xs text-gray-600 w-8">
                {parsePixelValue(element.styles?.shadowBlurRadius, 4)}px
              </span>
            </div>
          </div>

          {/* Shadow Color */}
          <div className="space-y-1">
            <Label className="text-xs font-medium">Shadow Color</Label>
            <div className="flex gap-2">
              <Input
                type="color"
                value={element.styles?.shadowColor || "#000000"}
                onChange={(e) => {
                  const newColor = e.target.value;
                  const styles = { ...element.styles, shadowColor: newColor };
                  const x = styles.shadowOffsetX || "2px";
                  const y = styles.shadowOffsetY || "2px";
                  const blur = styles.shadowBlurRadius || "4px";
                  styles.textShadow = `${x} ${y} ${blur} ${newColor}`;
                  onStyleChange(element.id, { styles });
                }}
                className="w-8 h-8 p-1 cursor-pointer"
              />
              <Input
                type="text"
                value={element.styles?.shadowColor || "#000000"}
                onChange={(e) => {
                  const newColor = e.target.value;
                  const styles = { ...element.styles, shadowColor: newColor };
                  const x = styles.shadowOffsetX || "2px";
                  const y = styles.shadowOffsetY || "2px";
                  const blur = styles.shadowBlurRadius || "4px";
                  styles.textShadow = `${x} ${y} ${blur} ${newColor}`;
                  onStyleChange(element.id, { styles });
                }}
                className="flex-1 font-mono text-xs"
                placeholder="#000000"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TextShadowControls;
