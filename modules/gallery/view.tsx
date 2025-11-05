import { GalleryData } from "./schema";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function GalleryView({ data }: { data: unknown }) {
  const gallery = data as GalleryData;

  const columnClasses = {
    "2": "grid-cols-1 md:grid-cols-2",
    "3": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    "4": "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <section className="section-spacing container-custom">
      {gallery.heading && (
        <h2 className="mb-12 text-center text-3xl font-bold">{gallery.heading}</h2>
      )}
      <div className={cn("grid gap-6", columnClasses[gallery.columns || "3"])}>
        {gallery.images.map((image, index) => (
          <div key={index} className="relative aspect-square overflow-hidden rounded-lg">
            <Image src={image.url} alt={image.alt} fill className="object-cover transition-transform hover:scale-105" />
          </div>
        ))}
      </div>
    </section>
  );
}

