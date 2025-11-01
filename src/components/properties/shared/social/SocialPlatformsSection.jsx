import React from "react";
import { Button } from "../../../ui/button";
import { Badge } from "../../../ui/badge";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../ui/accordion";
import { Share2, Plus } from "lucide-react";
import PlatformCard from "./PlatformCard";
import EmptyPlatformsState from "./EmptyPlatformsState";

/**
 * Social platforms section component
 */
const SocialPlatformsSection = ({
  icons,
  onAddPlatform,
  onUpdatePlatform,
  onRemovePlatform,
}) => {
  return (
    <AccordionItem value="platforms" className="border-0">
      <AccordionTrigger className="px-4 py-3 bg-pink-50/50 hover:bg-pink-50 border-b">
        <div className="flex items-center gap-2">
          <Share2 className="w-4 h-4 text-pink-600" />
          <span className="font-medium">Platforms</span>
          <Badge variant="outline" className="text-xs ml-auto mr-2">
            {icons.length}
          </Badge>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4 pt-2">
          {icons.length === 0 ? (
            <EmptyPlatformsState />
          ) : (
            <div className="space-y-3">
              {icons.map((icon, index) => (
                <PlatformCard
                  key={icon.id}
                  icon={icon}
                  index={index}
                  onUpdate={(field, value) =>
                    onUpdatePlatform(icon.id, field, value)
                  }
                  onRemove={() => onRemovePlatform(icon.id)}
                />
              ))}
            </div>
          )}

          <Button
            onClick={onAddPlatform}
            className="w-full gap-2"
            variant="outline"
          >
            <Plus className="w-4 h-4" />
            Add Platform
          </Button>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default SocialPlatformsSection;
