import { TypoShowcaseData } from "./schema";
import { cn } from "@/lib/utils";

export function TypoShowcaseView({ data }: { data: unknown }) {
  const typo = data as TypoShowcaseData;

  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <section className="section-spacing container-custom">
      <div className={cn("mx-auto max-w-4xl", alignmentClasses[typo.alignment || "left"])}>
        <div className="space-y-6">
          {typo.heading && (
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {typo.heading}
            </h1>
          )}
          
          {typo.paragraph && (
            <p className="text-lg text-muted-foreground leading-relaxed">
              {typo.paragraph}
            </p>
          )}

          {typo.showAllSizes && (
            <div className="space-y-4 mt-8">
              <h1 className="text-4xl font-bold">Heading 1</h1>
              <h2 className="text-3xl font-semibold">Heading 2</h2>
              <h3 className="text-2xl font-semibold">Heading 3</h3>
              <h4 className="text-xl font-medium">Heading 4</h4>
              <h5 className="text-lg font-medium">Heading 5</h5>
              <h6 className="text-base font-medium">Heading 6</h6>
              <p className="text-base">Body text - Regular paragraph text</p>
              <p className="text-sm text-muted-foreground">Small text - Secondary information</p>
              <p className="text-xs text-muted-foreground">Extra small text - Fine print</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

