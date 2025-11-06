"use client";

import { BenefitsData } from "./schema";
import { CheckCircle, Rocket, Shield, Users, Zap, Star, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  check: CheckCircle,
  rocket: Rocket,
  shield: Shield,
  users: Users,
  zap: Zap,
  star: Star,
  heart: Heart,
};

export function BenefitsView({ data }: { data: unknown }) {
  const benefits = data as BenefitsData;

  const columnClasses = {
    "2": "grid-cols-1 md:grid-cols-2",
    "3": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    "4": "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <section className="section-spacing container-custom">
      {benefits.heading && (
        <h2 className="mb-6 text-center text-3xl font-bold">{benefits.heading}</h2>
      )}
      {benefits.description && (
        <p className="mb-12 text-center text-muted-foreground">{benefits.description}</p>
      )}
      <div className={cn("grid gap-6", columnClasses[benefits.columns || "3"])}>
        {benefits.benefits?.map((benefit, index) => {
          const Icon = benefit.icon ? iconMap[benefit.icon] || CheckCircle : CheckCircle;
          return (
            <div key={index} className="flex gap-4 rounded-lg border bg-card p-6">
              {benefit.icon && (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
              )}
              <div className="flex-1">
                <h3 className="mb-2 text-lg font-semibold">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

