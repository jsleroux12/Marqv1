import { QuoteData } from "./schema";
import { cn } from "@/lib/utils";

export function QuoteView({ data }: { data: unknown }) {
  const quote = data as QuoteData;

  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const sizeClasses = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl",
  };

  const variantClasses = {
    default: "border-l-4 border-primary pl-4",
    bordered: "border-2 border-primary p-6 rounded-lg",
    highlighted: "bg-primary/10 border-l-4 border-primary pl-4 py-4 rounded-r-lg",
  };

  return (
    <section className="section-spacing container-custom">
      <div className={cn("mx-auto max-w-3xl", alignmentClasses[quote.alignment || "center"])}>
        <blockquote className={cn(sizeClasses[quote.size || "md"], variantClasses[quote.variant || "default"], "italic")}>
          <p className="mb-2">&ldquo;{quote.quote}&rdquo;</p>
          {quote.author && (
            <footer className="text-sm text-muted-foreground mt-4 not-italic">
              &mdash; {quote.author}
            </footer>
          )}
        </blockquote>
      </div>
    </section>
  );
}

