import { SectionData } from "./schema";
import { cn } from "@/lib/utils";

export function SectionView({ data }: { data: unknown }) {
  const section = data as SectionData;

  const paddingClasses = {
    none: "",
    sm: "py-4",
    md: "py-8",
    lg: "py-12",
    xl: "py-16",
  };

  const backgroundClasses = {
    none: "",
    muted: "bg-muted/50",
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
  };

  const maxWidthClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    full: "max-w-full",
  };

  const alignmentClasses = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  };

  return (
    <section
      className={cn(
        "w-full",
        paddingClasses[section.padding || "md"],
        backgroundClasses[section.background || "none"]
      )}
    >
      <div
        className={cn(
          "container-custom",
          maxWidthClasses[section.maxWidth || "full"],
          alignmentClasses[section.alignment || "left"]
        )}
      >
        {/* Le contenu sera injecté ici par les enfants */}
      </div>
    </section>
  );
}

