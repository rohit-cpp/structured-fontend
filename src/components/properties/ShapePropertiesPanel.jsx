import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { Trash2, Square, Circle } from "lucide-react";

// Hooks
import { useElementUpdate } from "../../hooks/useElementUpdate";
import { useShapeProperties } from "../../hooks/useShapeProperties";

// Components
import ShapeTypeSection from "./shared/shape/ShapeTypeSection";
import ShapeStyleSection from "./shared/shape/ShapeStyleSection";

import ShapeLayoutSection from "./shared/shape/ShapeLayoutSection";

// Constants
import { SHAPE_TABS } from "../../constants/shapePropertiesConstants";
import ShapeEffectsSection from "./shared/shape/ShapeEffectsSection";

/**
 * Shape Properties Panel Component
 * Refactored with clean architecture and modular design
 */
const ShapePropertiesPanel = ({
  element,
  updateElement,
  updateElementStyle,
  deleteElement,
}) => {
  // Guard clause
  if (!element) return null;

  // Custom hooks
  const { updateStyle, updateProperty } = useElementUpdate(
    element,
    updateElement
  );

  const {
    activeTab,
    setActiveTab,
    handleStyleChange,
    handleMultipleStyleChanges,
  } = useShapeProperties(element, updateElementStyle);

  // Get current shape type
  const shapeType = element.styles?.shapeType || "rectangle";

  // Handle shape change with proper state management
  const handleShapeChange = (newShape) => {
    handleStyleChange("shapeType", newShape);
  };

  // Handle color changes
  const handleColorChange = (property, value) => {
    handleStyleChange(property, value);
  };

  // Handle gradient changes
  const handleGradientChange = (property, value) => {
    handleStyleChange(property, value);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-cyan-100 rounded-md">
            {shapeType === "circle" ? (
              <Circle className="w-4 h-4 text-cyan-600" />
            ) : (
              <Square className="w-4 h-4 text-cyan-600" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-sm">Shape Properties</h3>
            <p className="text-xs text-gray-500">Rectangle or Circle</p>
          </div>
        </div>
        <Button
          onClick={() => deleteElement(element.id)}
          size="sm"
          variant="destructive"
          className="h-8 px-2"
        >
          <Trash2 className="w-3 h-3" />
        </Button>
      </div>

      <Separator />

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 h-8">
          {SHAPE_TABS.map((tab) => (
            <span
              key={tab.value}
              data-state={activeTab === tab.value ? "active" : "inactive"}
              onClick={() => setActiveTab(tab.value)}
              className="text-xs cursor-pointer"
            >
              {tab.label}
            </span>
          ))}
        </TabsList>

        {/* Shape Tab */}
        <TabsContent value="shape" className="space-y-4 mt-4">
          <ShapeTypeSection
            element={element}
            shapeType={shapeType}
            onShapeChange={handleShapeChange}
            onStyleChange={handleStyleChange}
          />
        </TabsContent>

        {/* Style Tab */}
        <TabsContent value="style" className="space-y-4 mt-4">
          <ShapeStyleSection
            element={element}
            onStyleChange={handleStyleChange}
            onColorChange={handleColorChange}
            onGradientChange={handleGradientChange}
          />
        </TabsContent>

        {/* Effects Tab */}
        <TabsContent value="effects" className="space-y-4 mt-4">
          <ShapeEffectsSection
            element={element}
            onStyleChange={handleStyleChange}
            onMultipleChanges={handleMultipleStyleChanges}
          />
        </TabsContent>

        {/* Layout Tab */}
        <TabsContent value="layout" className="space-y-4 mt-4">
          <ShapeLayoutSection
            element={element}
            onStyleChange={handleStyleChange}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ShapePropertiesPanel;
