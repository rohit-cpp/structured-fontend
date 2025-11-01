import React from "react";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";

/**
 * Icon color control component
 */
const IconColorControl = ({ value, onChange }) => {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">Icon Color</Label>
      <div className="flex gap-2">
        <Input
          type="color"
          value={value || "#666666"}
          onChange={(e) => onChange(e.target.value)}
          className="w-12 h-10 p-1 cursor-pointer"
        />
        <Input
          type="text"
          value={value || "#666666"}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 font-mono text-sm"
          placeholder="#666666"
        />
      </div>
    </div>
  );
};

export default IconColorControl;
