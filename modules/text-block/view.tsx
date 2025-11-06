import { TextBlockData } from "./schema";
import { cn } from "@/lib/utils";

export function TextBlockView({ data }: { data: unknown }) {
  const textBlock = data as TextBlockData;

  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
    justify: "text-justify",
  };

  const sizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
  };

  const colorClasses = {
    default: "text-foreground",
    muted: "text-muted-foreground",
    primary: "text-primary",
    secondary: "text-secondary",
  };

  const maxWidthClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    full: "max-w-full",
  };

  return (
    <section className="section-spacing container-custom">
      <div
        className={cn(
          "mx-auto",
          maxWidthClasses[textBlock.maxWidth || "full"],
          alignmentClasses[textBlock.alignment || "left"],
          sizeClasses[textBlock.size || "md"],
          colorClasses[textBlock.color || "default"]
        )}
      >
        <p className="whitespace-pre-line">{textBlock.text}</p>
      </div>
    </section>
  );
}

