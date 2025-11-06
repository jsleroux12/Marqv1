import { TitleSubtitleData } from "./schema";
import { cn } from "@/lib/utils";

export function TitleSubtitleView({ data }: { data: unknown }) {
  const titleSubtitle = data as TitleSubtitleData;

  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const titleSizeClasses = {
    sm: "text-2xl",
    md: "text-3xl",
    lg: "text-4xl",
    xl: "text-5xl",
    "2xl": "text-6xl",
  };

  const spacingClasses = {
    none: "gap-0",
    sm: "gap-2",
    md: "gap-4",
    lg: "gap-6",
  };

  return (
    <section className="section-spacing container-custom">
      <div
        className={cn(
          "mx-auto max-w-4xl",
          alignmentClasses[titleSubtitle.alignment || "center"],
          "flex flex-col",
          spacingClasses[titleSubtitle.spacing || "md"]
        )}
      >
        <h2 className={cn("font-bold tracking-tight", titleSizeClasses[titleSubtitle.titleSize || "xl"])}>
          {titleSubtitle.title}
        </h2>
        {titleSubtitle.subtitle && (
          <p className="text-lg text-muted-foreground">{titleSubtitle.subtitle}</p>
        )}
      </div>
    </section>
  );
}

