import React from "react";
import { ScrollArea } from "../../ui/scroll-area";
import SectionsList from "../sections/SectionsList";

/**
 * Sections tab content
 */
const SectionsTab = () => {
  return (
    <ScrollArea className="h-full">
      <div className="space-x-10 pb-6">
        <SectionsList />
      </div>
    </ScrollArea>
  );
};

export default SectionsTab;
