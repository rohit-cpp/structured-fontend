import React from "react";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Card, CardContent } from "../ui/card";
import { Maximize2 } from "lucide-react";
import { MAX_WIDTH_OPTIONS } from "../../constants/globalSettingsConstants";

/**
 * Max width control component
 */
const MaxWidthControl = ({ value, onChange }) => {
  return (
    <Card className="border-purple-200 bg-purple-50/30">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Maximize2 className="w-4 h-4 text-purple-600" />
          <Label className="text-sm font-semibold text-purple-900">
            Canvas Max Width
          </Label>
        </div>

        <Select value={value} onValueChange={onChange}>
          <SelectTrigger className="w-full border-purple-300">
            <SelectValue placeholder="Select width" />
          </SelectTrigger>
          <SelectContent>
            {MAX_WIDTH_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <p className="text-xs text-gray-600">
          Controls the maximum width of your newsletter canvas
        </p>
      </CardContent>
    </Card>
  );
};

export default MaxWidthControl;
