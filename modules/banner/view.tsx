import { BannerData } from "./schema";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

export function BannerView({ data }: { data: unknown }) {
  const banner = data as BannerData;

  const variantClasses = {
    default: "bg-muted text-muted-foreground",
    success: "bg-green-500 text-white",
    warning: "bg-yellow-500 text-white",
    error: "bg-red-500 text-white",
    info: "bg-blue-500 text-white",
  };

  return (
    <div className={cn("w-full py-3 px-4", variantClasses[banner.variant || "default"])}>
      <div className="container-custom flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <p className="text-sm font-medium">{banner.text}</p>
          {banner.cta && (
            <Button asChild size="sm" variant={banner.variant === "default" ? "default" : "secondary"}>
              <Link href={banner.cta.href}>{banner.cta.text}</Link>
            </Button>
          )}
        </div>
        {banner.dismissible && (
          <button
            className="ml-auto flex-shrink-0 rounded-md p-1 hover:bg-black/10"
            aria-label="Fermer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

