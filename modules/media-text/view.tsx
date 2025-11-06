import { MediaTextData } from "./schema";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MediaTextView({ data }: { data: unknown }) {
  const mediaText = data as MediaTextData;

  if (!mediaText.media?.url || mediaText.media.url.trim() === "") {
    return (
      <section className="section-spacing container-custom">
        <div className="text-center text-muted-foreground py-12">
          Aucun média configuré
        </div>
      </section>
    );
  }

  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const isMediaLeft = mediaText.layout === "media-left";

  return (
    <section className="section-spacing container-custom">
      {mediaText.heading && (
        <h2 className={cn("mb-8 text-3xl font-bold", alignmentClasses[mediaText.alignment || "left"])}>
          {mediaText.heading}
        </h2>
      )}
      <div className={cn(
        "grid gap-8 items-center",
        isMediaLeft ? "md:grid-cols-[1fr_1fr]" : "md:grid-cols-[1fr_1fr]"
      )}>
        {/* Média */}
        <div className={cn("order-1", !isMediaLeft && "md:order-2")}>
          {mediaText.media.type === "image" ? (
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <Image
                src={mediaText.media.url}
                alt={mediaText.media.alt || ""}
                fill
                className="object-cover"
              />
            </div>
          ) : (
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <video
                src={mediaText.media.url}
                className="w-full h-full object-cover"
                controls
                autoPlay={false}
                loop
                muted
              >
                Votre navigateur ne supporte pas la lecture de vidéos.
              </video>
            </div>
          )}
        </div>

        {/* Texte */}
        <div className={cn("order-2 space-y-4", !isMediaLeft && "md:order-1", alignmentClasses[mediaText.alignment || "left"])}>
          {mediaText.description && (
            <p className="text-lg text-muted-foreground">{mediaText.description}</p>
          )}
          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: mediaText.text }}
          />
          {mediaText.cta && (
            <Button asChild className="mt-4">
              <Link href={mediaText.cta.href}>{mediaText.cta.text}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

