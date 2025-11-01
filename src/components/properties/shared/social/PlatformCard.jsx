import React from "react";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import { Button } from "../../../ui/button";
import { Card, CardContent } from "../../../ui/card";
import { X, ExternalLink } from "lucide-react";
import { getPlatformInfo } from "../../../../constants/socialPlatformsConstants";
import PlatformSelector from "./PlatformSelector";

/**
 * Individual platform card component
 */
const PlatformCard = ({ icon, index, onUpdate, onRemove }) => {
  const platformInfo = getPlatformInfo(icon.platform);

  return (
    <Card className="border border-gray-200">
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: platformInfo?.color || "#666666",
                }}
              ></div>
              <Label className="text-sm font-medium">
                Platform #{index + 1}
              </Label>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onRemove}
              className="h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
            >
              <X className="w-3 h-3" />
            </Button>
          </div>

          {/* Platform Selector */}
          <PlatformSelector
            value={icon.platform}
            onChange={(value) => onUpdate("platform", value)}
          />

          {/* URL Input */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground uppercase tracking-wide flex items-center gap-1">
              <ExternalLink className="w-3 h-3" />
              URL
            </Label>
            <Input
              type="url"
              value={icon.url || ""}
              onChange={(e) => onUpdate("url", e.target.value)}
              placeholder="https://..."
              className="h-9 text-sm"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PlatformCard;
