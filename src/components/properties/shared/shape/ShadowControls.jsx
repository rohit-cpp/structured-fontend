import React from "react";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";

import { parsePixelValue } from "../../../../utils/styleUtils";

/**
 * Shadow controls component
 */
const ShadowControls = ({ styles, onChange }) => {
  const handleShadowChange = (property, value) => {
    const updates = {
      [property]: `${value}px`,
    };

    // Rebuild shadow
    const shadow = `${styles?.shadowOffsetX || "0px"} ${
      styles?.shadowOffsetY || "0px"
    } ${styles?.shadowBlurRadius || "0px"} ${styles?.shadowColor || "#000000"}`;

    updates.boxShadow = shadow;

    onChange(updates);
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-xs text-gray-600">X Offset</Label>
          <Input
            type="number"
            value={parsePixelValue(styles?.shadowOffsetX, 0)}
            onChange={(e) =>
              handleShadowChange("shadowOffsetX", e.target.value)
            }
            className="h-8 text-xs"
          />
        </div>
        <div>
          <Label className="text-xs text-gray-600">Y Offset</Label>
          <Input
            type="number"
            value={parsePixelValue(styles?.shadowOffsetY, 0)}
            onChange={(e) =>
              handleShadowChange("shadowOffsetY", e.target.value)
            }
            className="h-8 text-xs"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-xs text-gray-600">Blur</Label>
          <Input
            type="number"
            value={parsePixelValue(styles?.shadowBlurRadius, 0)}
            onChange={(e) =>
              handleShadowChange("shadowBlurRadius", e.target.value)
            }
            className="h-8 text-xs"
            min="0"
          />
        </div>
        <div>
          <Label className="text-xs text-gray-600">Shadow Color</Label>
          <Input
            type="color"
            value={styles?.shadowColor || "#000000"}
            onChange={(e) => {
              onChange({
                shadowColor: e.target.value,
              });
            }}
            className="h-8 p-1 rounded cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

export default ShadowControls;
