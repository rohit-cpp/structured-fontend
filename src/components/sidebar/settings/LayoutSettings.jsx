import React from "react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Badge } from "../../ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { LayoutTemplate } from "lucide-react";

/**
 * Layout settings component
 */
const LayoutSettings = ({ globalSettings, setGlobalSettings }) => {
  return (
    <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50/50 to-indigo-50/50 shadow-lg">
      <CardHeader className="pb-3 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-t-lg">
        <CardTitle className="text-base flex items-center gap-2">
          <LayoutTemplate className="w-4 h-4 text-purple-600" />
          <span className="text-purple-800">Layout Settings</span>
        </CardTitle>
        <CardDescription className="text-sm text-purple-700">
          Configure dimensions and spacing
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        {/* Max Width */}
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-gray-700">
            Max Width
          </Label>
          <div className="flex gap-1 items-center">
            <Input
              type="number"
              value={parseInt(globalSettings.maxWidth) || 0}
              onChange={(e) =>
                setGlobalSettings({
                  ...globalSettings,
                  maxWidth: `${e.target.value}px`,
                })
              }
              className="text-sm flex-1 min-w-0 border-2 border-purple-200 focus:border-purple-400"
            />
            <Badge
              variant="outline"
              className="text-xs flex-shrink-0 bg-purple-100 text-purple-700 border-purple-300"
            >
              px
            </Badge>
          </div>
        </div>

        {/* Minimum Height */}
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-gray-700">
            Minimum Height
          </Label>
          <div className="flex gap-1 items-center">
            <Input
              type="number"
              value={parseInt(globalSettings.minHeight) || 800}
              onChange={(e) =>
                setGlobalSettings({
                  ...globalSettings,
                  minHeight: `${e.target.value}px`,
                })
              }
              className="text-sm flex-1 min-w-0 border-2 border-purple-200 focus:border-purple-400"
            />
            <Badge
              variant="outline"
              className="text-xs flex-shrink-0 bg-purple-100 text-purple-700 border-purple-300"
            >
              px
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LayoutSettings;
