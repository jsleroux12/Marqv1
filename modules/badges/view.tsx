"use client";

import { BadgesData } from "./schema";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function BadgesView({ data }: { data: unknown }) {
  const badges = data as BadgesData;

  return (
    <section className="section-spacing container-custom">
      {badges.heading && (
        <h2 className={cn("mb-6 text-3xl font-bold", {
          "text-left": badges.alignment === "left",
          "text-center": badges.alignment === "center",
          "text-right": badges.alignment === "right",
        })}>
          {badges.heading}
        </h2>
      )}
      <div className={cn("flex flex-wrap gap-2", {
        "justify-start": badges.alignment === "left",
        "justify-center": badges.alignment === "center",
        "justify-end": badges.alignment === "right",
      })}>
        {badges.badges?.map((badge, index) => (
          <Badge key={index} variant={badge.variant || "default"}>
            {badge.text}
          </Badge>
        ))}
      </div>
    </section>
  );
}

