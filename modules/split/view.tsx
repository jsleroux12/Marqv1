import { SplitData } from "./schema";
import { cn } from "@/lib/utils";

export function SplitView({ data }: { data: unknown }) {
  const split = data as SplitData;

  const ratioClasses = {
    "50-50": "md:grid-cols-2",
    "33-67": "md:grid-cols-3",
    "67-33": "md:grid-cols-3",
    "25-75": "md:grid-cols-4",
    "75-25": "md:grid-cols-4",
  };

  const gapClasses = {
    none: "gap-0",
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
  };

  const firstColClasses = {
    "50-50": "md:col-span-1",
    "33-67": "md:col-span-1",
    "67-33": "md:col-span-2",
    "25-75": "md:col-span-1",
    "75-25": "md:col-span-3",
  };

  const secondColClasses = {
    "50-50": "md:col-span-1",
    "33-67": "md:col-span-2",
    "67-33": "md:col-span-1",
    "25-75": "md:col-span-3",
    "75-25": "md:col-span-1",
  };

  return (
    <div
      className={cn(
        "w-full grid grid-cols-1",
        ratioClasses[split.ratio || "50-50"],
        gapClasses[split.gap || "md"],
        split.reverse && "md:flex-row-reverse"
      )}
    >
      <div className={cn(firstColClasses[split.ratio || "50-50"], split.reverse && "md:order-2")}>
        {/* Colonne 1 */}
      </div>
      <div className={cn(secondColClasses[split.ratio || "50-50"], split.reverse && "md:order-1")}>
        {/* Colonne 2 */}
      </div>
    </div>
  );
}

