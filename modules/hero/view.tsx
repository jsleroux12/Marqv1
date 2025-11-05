import { HeroData } from "./schema";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function HeroView({ data }: { data: unknown }) {
  const hero = data as HeroData;

  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <section className="section-spacing container-custom">
      <div
        className={cn(
          "mx-auto grid max-w-6xl gap-8",
          hero.image ? "lg:grid-cols-2 lg:gap-12" : "max-w-4xl"
        )}
      >
        <div
          className={cn(
            "flex flex-col justify-center gap-6",
            alignmentClasses[hero.alignment || "center"]
          )}
        >
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            {hero.heading}
          </h1>

          {hero.subheading && (
            <p className="text-xl text-muted-foreground">{hero.subheading}</p>
          )}

          {(hero.cta || hero.secondaryCta) && (
            <div className="flex flex-wrap gap-4">
              {hero.cta && (
                <Button asChild size="lg">
                  <Link href={hero.cta.href}>{hero.cta.text}</Link>
                </Button>
              )}
              {hero.secondaryCta && (
                <Button asChild variant="outline" size="lg">
                  <Link href={hero.secondaryCta.href}>{hero.secondaryCta.text}</Link>
                </Button>
              )}
            </div>
          )}
        </div>

        {hero.image && (
          <div className="relative aspect-video overflow-hidden rounded-lg">
            <Image src={hero.image} alt={hero.heading} fill className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}

