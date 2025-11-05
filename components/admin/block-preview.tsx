"use client";

import { getBlockDefinition } from "@/modules/registry";

interface BlockPreviewProps {
  blockType: string;
  data: unknown;
}

export function BlockPreview({ blockType, data }: BlockPreviewProps) {
  const block = getBlockDefinition(blockType);
  
  if (!block) {
    return <div className="text-muted-foreground">Module non trouvé</div>;
  }

  const ViewComponent = block.View;
  
  return <ViewComponent data={data} />;
}

