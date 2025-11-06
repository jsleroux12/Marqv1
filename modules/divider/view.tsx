import { DividerData } from "./schema";
import { cn } from "@/lib/utils";

export function DividerView({ data }: { data: unknown }) {
  const divider = data as DividerData;

  const styleClasses = {
    solid: "border-solid",
    dashed: "border-dashed",
    dotted: "border-dotted",
  };

  const thicknessClasses = {
    thin: "border-t",
    medium: "border-t-2",
    thick: "border-t-4",
  };

  const spacingClasses = {
    none: "",
    sm: "my-4",
    md: "my-8",
    lg: "my-12",
  };

  return (
    <hr
      className={cn(
        "w-full border-border",
        styleClasses[divider.style || "solid"],
        thicknessClasses[divider.thickness || "medium"],
        spacingClasses[divider.spacing || "md"]
      )}
    />
  );
}

