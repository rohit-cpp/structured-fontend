import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { BarChart3, Layers, Type, Image, Link } from "lucide-react";

/**
 * Statistics section component
 */
const StatsSection = ({ elements }) => {
  // Calculate element type counts
  const getElementStats = () => {
    const stats = {
      total: elements.length,
      text: 0,
      image: 0,
      button: 0,
      other: 0,
    };

    elements.forEach((element) => {
      switch (element.type) {
        case "text":
        case "header":
          stats.text++;
          break;
        case "image":
          stats.image++;
          break;
        case "button":
          stats.button++;
          break;
        default:
          stats.other++;
      }
    });

    return stats;
  };

  const stats = getElementStats();

  const statItems = [
    {
      icon: Layers,
      label: "Total Elements",
      value: stats.total,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      icon: Type,
      label: "Text Elements",
      value: stats.text,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      icon: Image,
      label: "Images",
      value: stats.image,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      icon: Link,
      label: "Buttons",
      value: stats.button,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ];

  return (
    <Card className="border-emerald-200 bg-emerald-50/30">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-emerald-600" />
          <span className="text-emerald-900">Statistics</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {statItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded ${item.bgColor}`}>
                    <Icon className={`w-3 h-3 ${item.color}`} />
                  </div>
                  <span className="text-xs text-gray-700">{item.label}</span>
                </div>
                <Badge variant="secondary" className="text-xs font-mono">
                  {item.value}
                </Badge>
              </div>
              {index < statItems.length - 1 && <Separator className="mt-3" />}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default StatsSection;
