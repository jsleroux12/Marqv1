import { CTAData } from "./schema";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CTAView({ data }: { data: unknown }) {
  const cta = data as CTAData;

  return (
    <section className="section-spacing container-custom">
      <div className="mx-auto max-w-3xl rounded-2xl bg-primary px-8 py-16 text-center text-primary-foreground">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">{cta.heading}</h2>
        {cta.description && <p className="mb-8 text-lg opacity-90">{cta.description}</p>}
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" variant="secondary">
            <Link href={cta.primaryButton.href}>{cta.primaryButton.text}</Link>
          </Button>
          {cta.secondaryButton && (
            <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
              <Link href={cta.secondaryButton.href}>{cta.secondaryButton.text}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

