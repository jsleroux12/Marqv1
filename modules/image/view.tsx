import { ImageData } from "./schema";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function ImageView({ data }: { data: unknown }) {
  const image = data as ImageData;

  const widthClasses = {
    sm: "max-w-2xl",
    md: "max-w-4xl",
    lg: "max-w-6xl",
    full: "max-w-full",
  };

  return (
    <section className="section-spacing container-custom">
      <div className={cn("mx-auto", widthClasses[image.width || "lg"])}>
        <div className="relative aspect-video overflow-hidden rounded-lg">
          <Image src={image.url} alt={image.alt} fill className="object-cover" />
        </div>
        {image.caption && (
          <p className="mt-4 text-center text-sm text-muted-foreground">{image.caption}</p>
        )}
      </div>
    </section>
  );
}

