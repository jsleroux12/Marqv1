"use client";

import { StatsData } from "./schema";
import { TrendingUp, Users, Award, DollarSign, Zap, Target } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  trending: TrendingUp,
  users: Users,
  award: Award,
  dollar: DollarSign,
  zap: Zap,
  target: Target,
};

export function StatsView({ data }: { data: unknown }) {
  const stats = data as StatsData;

  const columnClasses = {
    "2": "grid-cols-1 md:grid-cols-2",
    "3": "grid-cols-1 md:grid-cols-3",
    "4": "grid-cols-2 md:grid-cols-4",
  };

  return (
    <section className="section-spacing container-custom">
      {stats.heading && (
        <h2 className="mb-6 text-center text-3xl font-bold">{stats.heading}</h2>
      )}
      {stats.description && (
        <p className="mb-12 text-center text-muted-foreground">{stats.description}</p>
      )}
      <div className={cn("grid gap-6", columnClasses[stats.columns || "4"])}>
        {stats.stats?.map((stat, index) => {
          const Icon = stat.icon ? iconMap[stat.icon] || TrendingUp : null;
          return (
            <div key={index} className="flex flex-col items-center text-center rounded-lg border bg-card p-6">
              {Icon && (
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
              )}
              <div className="mb-2 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{stat.value}</span>
                {stat.suffix && (
                  <span className="text-xl text-muted-foreground">{stat.suffix}</span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

