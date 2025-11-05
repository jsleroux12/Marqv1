import { PricingData } from "./schema";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function PricingView({ data }: { data: unknown }) {
  const pricing = data as PricingData;

  return (
    <section className="section-spacing container-custom">
      {pricing.heading && (
        <h2 className="mb-12 text-center text-3xl font-bold">{pricing.heading}</h2>
      )}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {pricing.plans.map((plan, index) => (
          <div
            key={index}
            className={cn(
              "relative flex flex-col rounded-lg border p-8",
              plan.highlighted && "border-primary shadow-lg ring-2 ring-primary"
            )}
          >
            {plan.highlighted && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground">
                Populaire
              </div>
            )}
            <h3 className="mb-2 text-2xl font-bold">{plan.name}</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold">{plan.price}</span>
              {plan.period && <span className="text-muted-foreground">/{plan.period}</span>}
            </div>
            <ul className="mb-8 flex-1 space-y-3">
              {plan.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button asChild className="w-full" variant={plan.highlighted ? "default" : "outline"}>
              <Link href={plan.cta.href}>{plan.cta.text}</Link>
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}

