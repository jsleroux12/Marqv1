import { SpacerData } from "./schema";
import { cn } from "@/lib/utils";

export function SpacerView({ data }: { data: unknown }) {
  const spacer = data as SpacerData;

  const heightClasses = {
    sm: "h-4",
    md: "h-8",
    lg: "h-16",
    xl: "h-24",
    "2xl": "h-32",
  };

  return <div className={cn("w-full", heightClasses[spacer.height || "md"])} />;
}

