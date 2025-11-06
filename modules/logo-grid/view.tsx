import { LogoGridData } from "./schema";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoGridView({ data }: { data: unknown }) {
  const logoGrid = data as LogoGridData;
  const validLogos = logoGrid.logos?.filter((logo) => logo.url && logo.url.trim() !== "") || [];

  if (validLogos.length === 0) {
    return (
      <section className="section-spacing container-custom">
        <div className="text-center text-muted-foreground py-12">
          Aucun logo dans la grille
        </div>
      </section>
    );
  }

  const columnClasses = {
    "2": "grid-cols-2 md:grid-cols-2",
    "3": "grid-cols-2 md:grid-cols-3",
    "4": "grid-cols-2 md:grid-cols-4",
    "5": "grid-cols-2 md:grid-cols-5",
    "6": "grid-cols-3 md:grid-cols-6",
  };

  return (
    <section className="section-spacing container-custom">
      {logoGrid.heading && (
        <h2 className="mb-4 text-center text-3xl font-bold">{logoGrid.heading}</h2>
      )}
      {logoGrid.description && (
        <p className="mb-12 text-center text-muted-foreground">{logoGrid.description}</p>
      )}
      <div className={cn("grid gap-8 items-center justify-items-center", columnClasses[logoGrid.columns || "4"])}>
        {validLogos.map((logo, index) => {
          const content = (
            <div
              className={cn(
                "relative h-16 w-full flex items-center justify-center transition-all",
                logoGrid.grayscale && "grayscale hover:grayscale-0",
                logoGrid.hoverEffect && "hover:scale-110"
              )}
            >
              <Image
                src={logo.url}
                alt={logo.alt || logo.name || `Logo ${index + 1}`}
                fill
                className="object-contain"
              />
            </div>
          );

          if (logo.href) {
            return (
              <Link
                key={index}
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                {content}
              </Link>
            );
          }

          return <div key={index} className="w-full">{content}</div>;
        })}
      </div>
    </section>
  );
}

