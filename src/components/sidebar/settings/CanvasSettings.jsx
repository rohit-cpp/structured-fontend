import React from "react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Monitor } from "lucide-react";

/**
 * Canvas settings component
 */
const CanvasSettings = ({ globalSettings, setGlobalSettings }) => {
  return (
    <Card className="border-2 border-orange-200 bg-gradient-to-br from-orange-50/50 to-amber-50/50 shadow-lg">
      <CardHeader className="pb-3 bg-gradient-to-r from-orange-100 to-amber-100 rounded-t-lg">
        <CardTitle className="text-base flex items-center gap-2">
          <Monitor className="w-4 h-4 text-orange-600" />
          <span className="text-orange-800">Canvas Settings</span>
        </CardTitle>
        <CardDescription className="text-sm text-orange-700">
          Control the overall appearance of your newsletter
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        {/* Canvas Background */}
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-gray-700">
            Canvas Background
          </Label>
          <div className="flex gap-2">
            <div className="relative">
              <Input
                type="color"
                value={globalSettings.backgroundColor || "#ffffff"}
                onChange={(e) =>
                  setGlobalSettings({
                    ...globalSettings,
                    backgroundColor: e.target.value,
                  })
                }
                className="w-12 h-10 p-1 cursor-pointer flex-shrink-0 border-2 border-orange-200 rounded-lg shadow-sm"
              />
            </div>
            <Input
              type="text"
              value={globalSettings.backgroundColor || "#ffffff"}
              onChange={(e) =>
                setGlobalSettings({
                  ...globalSettings,
                  backgroundColor: e.target.value,
                })
              }
              className="flex-1 font-mono text-sm min-w-0 border-2 border-orange-200 focus:border-orange-400"
            />
          </div>
        </div>

        {/* Newsletter Background */}
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-gray-700">
            Newsletter Background
          </Label>
          <div className="flex gap-2">
            <div className="relative">
              <Input
                type="color"
                value={globalSettings.newsletterColor || "#ffffff"}
                onChange={(e) =>
                  setGlobalSettings({
                    ...globalSettings,
                    newsletterColor: e.target.value,
                  })
                }
                className="w-12 h-10 p-1 cursor-pointer flex-shrink-0 border-2 border-orange-200 rounded-lg shadow-sm"
              />
            </div>
            <Input
              type="text"
              value={globalSettings.newsletterColor || "#ffffff"}
              onChange={(e) =>
                setGlobalSettings({
                  ...globalSettings,
                  newsletterColor: e.target.value,
                })
              }
              className="flex-1 font-mono text-sm min-w-0 border-2 border-orange-200 focus:border-orange-400"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CanvasSettings;
