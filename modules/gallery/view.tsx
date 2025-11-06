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

  // Filtrer les images avec une URL valide
  const validImages = gallery.images?.filter((image) => image.url && image.url.trim() !== "") || [];

  return (
    <section className="section-spacing container-custom">
      {gallery.heading && (
        <h2 className="mb-12 text-center text-3xl font-bold">{gallery.heading}</h2>
      )}
      {validImages.length === 0 ? (
        <div className="text-center text-muted-foreground py-12">
          Aucune image dans la galerie
        </div>
      ) : (
        <div className={cn("grid gap-6", columnClasses[gallery.columns || "3"])}>
          {validImages.map((image, index) => (
            <div key={index} className="relative aspect-square overflow-hidden rounded-lg">
              <Image 
                src={image.url} 
                alt={image.alt || `Image ${index + 1}`} 
                fill 
                className="object-cover transition-transform hover:scale-105" 
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

