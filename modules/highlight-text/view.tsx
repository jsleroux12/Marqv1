import { HighlightTextData } from "./schema";
import { cn } from "@/lib/utils";

export function HighlightTextView({ data }: { data: unknown }) {
  const highlight = data as HighlightTextData;

  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const highlightClasses = {
    yellow: {
      underline: "underline decoration-yellow-400",
      background: "bg-yellow-400 text-yellow-900",
      outline: "border-2 border-yellow-400",
    },
    blue: {
      underline: "underline decoration-blue-400",
      background: "bg-blue-400 text-blue-900",
      outline: "border-2 border-blue-400",
    },
    green: {
      underline: "underline decoration-green-400",
      background: "bg-green-400 text-green-900",
      outline: "border-2 border-green-400",
    },
    red: {
      underline: "underline decoration-red-400",
      background: "bg-red-400 text-red-900",
      outline: "border-2 border-red-400",
    },
    purple: {
      underline: "underline decoration-purple-400",
      background: "bg-purple-400 text-purple-900",
      outline: "border-2 border-purple-400",
    },
    pink: {
      underline: "underline decoration-pink-400",
      background: "bg-pink-400 text-pink-900",
      outline: "border-2 border-pink-400",
    },
  };

  const colorClasses = highlightClasses[highlight.highlightColor || "yellow"];
  const variantClass = colorClasses[highlight.variant || "background"];

  return (
    <section className="section-spacing container-custom">
      <div className={cn("mx-auto max-w-4xl", alignmentClasses[highlight.alignment || "left"])}>
        <p className={cn("text-xl font-medium inline-block px-3 py-1 rounded", variantClass)}>
          {highlight.text}
        </p>
      </div>
    </section>
  );
}

