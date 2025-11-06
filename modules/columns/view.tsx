import { ColumnsData } from "./schema";
import { cn } from "@/lib/utils";

export function ColumnsView({ data }: { data: unknown }) {
  const columns = data as ColumnsData;

  const gapClasses = {
    none: "gap-0",
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
  };

  const gridColsClasses: Record<number, string> = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    5: "grid-cols-1 md:grid-cols-2 lg:grid-cols-5",
    6: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6",
    7: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7",
    8: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8",
    9: "grid-cols-1 md:grid-cols-3 lg:grid-cols-9",
    10: "grid-cols-1 md:grid-cols-2 lg:grid-cols-5 xl:grid-cols-10",
    11: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-11",
    12: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-12",
  };

  return (
    <div
      className={cn(
        "w-full grid",
        gridColsClasses[columns.columns || 2],
        gapClasses[columns.gap || "md"],
        columns.equalHeight && "items-stretch"
      )}
    >
      {/* Le contenu sera injecté ici */}
    </div>
  );
}

