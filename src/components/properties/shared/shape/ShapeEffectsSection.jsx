import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { RotateCw } from "lucide-react";
import OpacityControl from "./OpacityControl";
import ShadowControls from "./ShadowControls";
import RotationControl from "./RotationControl";

/**
 * Shape effects section component
 */
const ShapeEffectsSection = ({ element, onStyleChange, onMultipleChanges }) => {
  return (
    <div className="space-y-4">
      {/* Opacity */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Opacity</CardTitle>
        </CardHeader>
        <CardContent>
          <OpacityControl styles={element.styles} onChange={onStyleChange} />
        </CardContent>
      </Card>

      {/* Shadow */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Box Shadow</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <ShadowControls
            styles={element.styles}
            onChange={onMultipleChanges}
          />
        </CardContent>
      </Card>

      {/* Rotation */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <RotateCw className="w-4 h-4" />
            Rotation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RotationControl
            styles={element.styles}
            onChange={onMultipleChanges}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default ShapeEffectsSection;
