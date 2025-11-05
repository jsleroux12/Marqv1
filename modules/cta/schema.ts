import { z } from "zod";

export const ctaSchema = z.object({
  heading: z.string(),
  description: z.string().optional(),
  primaryButton: z.object({
    text: z.string(),
    href: z.string(),
  }),
  secondaryButton: z
    .object({
      text: z.string(),
      href: z.string(),
    })
    .optional(),
});

export type CTAData = z.infer<typeof ctaSchema>;

