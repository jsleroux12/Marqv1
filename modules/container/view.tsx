import { ContainerData } from "./schema";
import { cn } from "@/lib/utils";

export function ContainerView({ data }: { data: unknown }) {
  const container = data as ContainerData;

  const maxWidthClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    full: "max-w-full",
  };

  const paddingClasses = {
    none: "",
    sm: "px-4",
    md: "px-6",
    lg: "px-8",
  };

  const alignmentClasses = {
    left: "mx-0",
    center: "mx-auto",
    right: "ml-auto mr-0",
  };

  return (
    <div
      className={cn(
        "w-full",
        maxWidthClasses[container.maxWidth || "xl"],
        paddingClasses[container.padding || "md"],
        alignmentClasses[container.alignment || "left"]
      )}
    >
      {/* Le contenu sera injecté ici */}
    </div>
  );
}

