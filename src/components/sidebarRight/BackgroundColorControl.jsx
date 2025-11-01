import React from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Palette } from "lucide-react";
import { PRESET_BACKGROUND_COLORS } from "../../constants/globalSettingsConstants";

/**
 * Background color control component
 */
const BackgroundColorControl = ({ value, onChange }) => {
  return (
    <Card className="border-blue-200 bg-blue-50/30">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-blue-600" />
          <Label className="text-sm font-semibold text-blue-900">
            Background Color
          </Label>
        </div>

        {/* Color Input */}
        <div className="flex gap-2">
          <Input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-12 h-10 p-1 cursor-pointer border-blue-300"
          />
          <Input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 h-10 text-sm font-mono border-blue-300"
            placeholder="#f5f5f5"
          />
        </div>

        {/* Preset Colors */}
        <div>
          <Label className="text-xs text-gray-600 mb-2 block">
            Quick Presets
          </Label>
          <div className="grid grid-cols-6 gap-2">
            {PRESET_BACKGROUND_COLORS.map((color) => (
              <Button
                key={color.value}
                type="button"
                variant="outline"
                size="sm"
                className="w-full h-8 p-0 border-2"
                style={{
                  backgroundColor: color.value,
                  borderColor: value === color.value ? "#3b82f6" : "#e5e7eb",
                }}
                onClick={() => onChange(color.value)}
                title={color.label}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BackgroundColorControl;
