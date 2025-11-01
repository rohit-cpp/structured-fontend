import React from "react";
import { Share2 } from "lucide-react";

/**
 * Empty state when no platforms are added
 */
const EmptyPlatformsState = () => {
  return (
    <div className="text-center py-8 text-muted-foreground">
      <Share2 className="w-12 h-12 mx-auto mb-3 opacity-30" />
      <p className="text-sm">No social platforms added yet</p>
      <p className="text-xs mt-1">Click "Add Platform" to get started</p>
    </div>
  );
};

export default EmptyPlatformsState;
