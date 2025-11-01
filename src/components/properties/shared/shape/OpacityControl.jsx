import React from "react";

import { Slider } from "../../../ui/slider";
import { Label } from "../../../ui/label";
import { Badge } from "../../../ui/badge";

/**
 * Opacity control component
 */
const OpacityControl = ({ styles, onChange }) => {
  const opacity = parseFloat(styles?.opacity || 1);
  const opacityPercent = Math.round(opacity * 100);

  return (
    <div className="space-y-2">
      <Slider
        value={[opacity * 100]}
        onValueChange={(value) =>
          onChange("opacity", (value[0] / 100).toString())
        }
        max={100}
        min={0}
        step={1}
        className="w-full"
      />
      <div className="flex justify-between text-xs text-gray-500">
        <span>0%</span>
        <Badge variant="secondary" className="text-xs">
          {opacityPercent}%
        </Badge>
        <span>100%</span>
      </div>
    </div>
  );
};

export default OpacityControl;
