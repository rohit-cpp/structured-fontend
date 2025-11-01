import React from "react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { parsePixelValue } from "../../../utils/styleUtils";

/**
 * Corner radius controls for rectangles
 */
const CornerRadiusControls = ({ styles, onChange }) => {
  const corners = [
    { key: "borderTopLeftRadius", label: "Top-Left" },
    { key: "borderTopRightRadius", label: "Top-Right" },
    { key: "borderBottomLeftRadius", label: "Bottom-Left" },
    { key: "borderBottomRightRadius", label: "Bottom-Right" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {corners.slice(0, 2).map(({ key, label }) => (
          <div key={key}>
            <Label className="text-xs text-gray-600">{label}</Label>
            <Input
              type="number"
              value={parsePixelValue(styles?.[key], 0)}
              onChange={(e) => onChange(key, `${e.target.value}px`)}
              className="h-8 text-xs"
              min="0"
              max="100"
            />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {corners.slice(2).map(({ key, label }) => (
          <div key={key}>
            <Label className="text-xs text-gray-600">{label}</Label>
            <Input
              type="number"
              value={parsePixelValue(styles?.[key], 0)}
              onChange={(e) => onChange(key, `${e.target.value}px`)}
              className="h-8 text-xs"
              min="0"
              max="100"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CornerRadiusControls;
