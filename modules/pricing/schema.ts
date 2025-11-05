import { z } from "zod";

export const pricingSchema = z.object({
  heading: z.string().optional(),
  plans: z.array(
    z.object({
      name: z.string(),
      price: z.string(),
      period: z.string().optional(),
      features: z.array(z.string()),
      cta: z.object({
        text: z.string(),
        href: z.string(),
      }),
      highlighted: z.boolean().optional(),
    })
  ),
});

export type PricingData = z.infer<typeof pricingSchema>;

