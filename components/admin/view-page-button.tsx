"use client";

import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { PageStatus } from "@prisma/client";

interface ViewPageButtonProps {
  tenantSlug: string;
  pageSlug: string;
  status: PageStatus;
}

export function ViewPageButton({ tenantSlug, pageSlug, status }: ViewPageButtonProps) {
  if (status !== "PUBLISHED") {
    return null;
  }

  const handleViewPage = () => {
    const url = pageSlug === "home" 
      ? `/${tenantSlug}` 
      : `/${tenantSlug}/${pageSlug}`;
    window.open(url, "_blank");
  };

  return (
    <Button variant="outline" size="sm" onClick={handleViewPage}>
      <ExternalLink className="mr-2 h-4 w-4" />
      Voir le site
    </Button>
  );
}

