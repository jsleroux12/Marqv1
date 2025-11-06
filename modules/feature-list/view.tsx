import { FeatureListData } from "./schema";
import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function FeatureListView({ data }: { data: unknown }) {
  const featureList = data as FeatureListData;

  const layoutClasses = {
    list: "flex flex-col gap-4",
    grid: "grid gap-6",
    compact: "flex flex-col gap-2",
  };

  const gridColsClasses: Record<number, string> = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <section className="section-spacing container-custom">
      <div className="mx-auto max-w-4xl">
        {(featureList.heading || featureList.description) && (
          <div className="mb-8 text-center">
            {featureList.heading && (
              <h2 className="text-3xl font-bold tracking-tight mb-2">{featureList.heading}</h2>
            )}
            {featureList.description && (
              <p className="text-lg text-muted-foreground">{featureList.description}</p>
            )}
          </div>
        )}

        <div
          className={cn(
            featureList.layout === "grid" ? gridColsClasses[featureList.columns || 2] : "",
            layoutClasses[featureList.layout || "list"]
          )}
        >
          {featureList.features.map((feature, index) => (
            <div
              key={index}
              className={cn(
                "flex gap-3",
                featureList.layout === "compact" && "text-sm"
              )}
            >
              <div className="flex-shrink-0">
                {feature.icon ? (
                  <span className="text-2xl">{feature.icon}</span>
                ) : (
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                )}
              </div>
              <div className="flex-1">
                <h3 className={cn("font-semibold", featureList.layout === "compact" && "text-sm")}>
                  {feature.title}
                </h3>
                {feature.description && (
                  <p className={cn("text-muted-foreground mt-1", featureList.layout === "compact" && "text-xs")}>
                    {feature.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

