import React from "react";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import { Badge } from "../../../ui/badge";
import { parsePixelValue } from "../../../../utils/styleUtils";

/**
 * Rotation control component
 */
const RotationControl = ({ styles, onChange }) => {
  const rotation = parsePixelValue(styles?.rotation, 0);

  const handleRotationChange = (value) => {
    onChange({
      rotation: `${value}deg`,
      transform: `rotate(${value}deg)`,
    });
  };

  return (
    <div className="space-y-2">
      <Input
        type="number"
        value={rotation}
        onChange={(e) => handleRotationChange(e.target.value)}
        className="h-8 text-xs"
        min="0"
        max="360"
      />
      <div className="flex justify-between text-xs text-gray-500">
        <span>0°</span>
        <Badge variant="secondary" className="text-xs">
          {rotation}°
        </Badge>
        <span>360°</span>
      </div>
    </div>
  );
};

export default RotationControl;
