"use client";

import { ValuePropData } from "./schema";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function ValuePropView({ data }: { data: unknown }) {
  const valueProp = data as ValuePropData;

  return (
    <section className="section-spacing container-custom">
      <div className={cn("grid gap-8 md:grid-cols-2 items-center", {
        "md:flex-row-reverse": valueProp.alignment === "right",
      })}>
        {valueProp.image && (
          <div className={cn({
            "md:order-2": valueProp.alignment === "right",
          })}>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
              <Image
                src={valueProp.image}
                alt={valueProp.heading || "Image"}
                fill
                className="object-cover"
              />
            </div>
          </div>
        )}
        <div className={cn({
          "md:order-1": valueProp.alignment === "right",
        })}>
          {valueProp.heading && (
            <h2 className="mb-4 text-3xl font-bold">{valueProp.heading}</h2>
          )}
          {valueProp.subheading && (
            <h3 className="mb-4 text-xl text-muted-foreground">{valueProp.subheading}</h3>
          )}
          {valueProp.description && (
            <p className="mb-6 text-muted-foreground">{valueProp.description}</p>
          )}
          {valueProp.cta && (
            <Button asChild>
              <a href={valueProp.cta.href}>{valueProp.cta.text}</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

