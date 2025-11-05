import { FeaturesData } from "./schema";
import { Rocket, Shield, Users, Zap, Star, Heart } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  rocket: Rocket,
  shield: Shield,
  users: Users,
  zap: Zap,
  star: Star,
  heart: Heart,
};

export function FeaturesView({ data }: { data: unknown }) {
  const features = data as FeaturesData;

  return (
    <section className="section-spacing container-custom">
      {features.heading && (
        <h2 className="mb-12 text-center text-3xl font-bold">{features.heading}</h2>
      )}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {features.features.map((feature, index) => {
          const Icon = iconMap[feature.icon] || Star;
          return (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

