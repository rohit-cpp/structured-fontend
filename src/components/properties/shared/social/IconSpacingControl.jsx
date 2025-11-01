import React from "react";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import { Badge } from "../../../ui/badge";
import { parsePixelValue } from "../../../../utils/styleUtils";

/**
 * Icon spacing control component
 */
const IconSpacingControl = ({ value, onChange }) => {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">Spacing Between Icons</Label>
      <div className="flex gap-1 items-center">
        <Input
          type="number"
          value={parsePixelValue(value, 8)}
          onChange={(e) => onChange(`${e.target.value}px`)}
          className="text-sm"
          min="0"
          max="50"
        />
        <Badge variant="outline" className="text-xs">
          px
        </Badge>
      </div>
    </div>
  );
};

export default IconSpacingControl;
