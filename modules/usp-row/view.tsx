"use client";

import { USPRowData } from "./schema";
import { CheckCircle, Star, Award, Zap, Shield, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  check: CheckCircle,
  star: Star,
  award: Award,
  zap: Zap,
  shield: Shield,
  rocket: Rocket,
};

export function USPRowView({ data }: { data: unknown }) {
  const usp = data as USPRowData;

  const columnClasses = {
    "2": "grid-cols-1 md:grid-cols-2",
    "3": "grid-cols-1 md:grid-cols-3",
    "4": "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <section className="section-spacing container-custom">
      {usp.heading && (
        <h2 className="mb-12 text-center text-3xl font-bold">{usp.heading}</h2>
      )}
      <div className={cn("grid gap-6", columnClasses[usp.columns || "3"])}>
        {usp.usps?.map((item, index) => {
          const Icon = item.icon ? iconMap[item.icon] || CheckCircle : CheckCircle;
          return (
            <div key={index} className="flex items-start gap-4">
              {item.icon && (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
              )}
              <div className="flex-1">
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                {item.description && (
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

