import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { Type, Image, Layout, Sparkles } from "lucide-react";
import {
  ELEMENT_TYPES,
  ELEMENT_CATEGORIES,
} from "../../constants/sidebarLeftConstants";
import ElementButton from "./ElementButton";

/**
 * Enhanced element type grid with categories
 */
const ElementTypeGridEnhanced = ({ onAddElement }) => {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { value: "all", label: "All", icon: Sparkles },
    {
      value: "text",
      label: "Text",
      icon: Type,
      types: ELEMENT_CATEGORIES.TEXT,
    },
    {
      value: "visual",
      label: "Visual",
      icon: Image,
      types: ELEMENT_CATEGORIES.VISUAL,
    },
    {
      value: "layout",
      label: "Layout",
      icon: Layout,
      types: ELEMENT_CATEGORIES.LAYOUT,
    },
  ];

  const getFilteredElements = () => {
    if (activeCategory === "all") {
      return ELEMENT_TYPES;
    }

    const category = categories.find((cat) => cat.value === activeCategory);
    if (!category || !category.types) {
      return ELEMENT_TYPES;
    }

    return ELEMENT_TYPES.filter((element) =>
      category.types.includes(element.type)
    );
  };

  const filteredElements = getFilteredElements();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-sm text-gray-900">Add Elements</h3>
        <Badge variant="secondary" className="text-xs">
          {filteredElements.length}
        </Badge>
      </div>

      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <TabsList className="grid w-full grid-cols-4 h-8">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <TabsTrigger
                key={category.value}
                value={category.value}
                className="text-xs"
              >
                <Icon className="w-3 h-3 mr-1" />
                {category.label}
              </TabsTrigger>
            );
          })}
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-2 gap-2">
        {filteredElements.map(({ type, icon, label }) => (
          <ElementButton
            key={type}
            type={type}
            icon={icon}
            label={label}
            onClick={onAddElement}
          />
        ))}
      </div>
    </div>
  );
};

export default ElementTypeGridEnhanced;
