"use client";

import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { PageStatus, Page } from "@prisma/client";

interface ViewPageButtonProps {
  tenantSlug: string;
  pageSlug: string;
  status: PageStatus;
  page?: Page;
}

export function ViewPageButton({ tenantSlug, pageSlug, status, page }: ViewPageButtonProps) {
  const handleViewPage = () => {
    // Vérifier si une URL publique personnalisée est définie
    const seo = page?.seo as { publicUrl?: string } | null;
    const customUrl = seo?.publicUrl?.trim();
    
    let url: string;
    if (customUrl) {
      // Utiliser l'URL personnalisée (ajouter / si nécessaire)
      url = customUrl.startsWith("/") ? customUrl : `/${customUrl}`;
    } else {
      // Utiliser l'URL par défaut
      url = pageSlug === "home" 
        ? `/${tenantSlug}` 
        : `/${tenantSlug}/${pageSlug}`;
    }
    
    window.open(url, "_blank");
  };

  return (
    <Button variant="outline" size="sm" onClick={handleViewPage}>
      <ExternalLink className="mr-2 h-4 w-4" />
      {status === "PUBLISHED" ? "Voir le site" : "Voir le brouillon"}
    </Button>
  );
}

