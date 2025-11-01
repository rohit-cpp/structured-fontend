import React from "react";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { BarChart3 } from "lucide-react";

/**
 * Statistics component
 */
const Statistics = ({ elementCount }) => {
  return (
    <Card className="border-2 border-emerald-200 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 shadow-lg">
      <CardHeader className="pb-3 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-t-lg">
        <CardTitle className="text-base flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-emerald-600" />
          <span className="text-emerald-800">Statistics</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-emerald-200">
          <span className="text-sm font-semibold text-gray-700">
            Total Elements
          </span>
          <Badge
            variant="secondary"
            className="font-mono text-lg bg-emerald-100 text-emerald-800 px-3 py-1"
          >
            {elementCount}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default Statistics;
