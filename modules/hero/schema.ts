import { z } from "zod";

export const heroSchema = z.object({
  heading: z.string().min(1, "Le titre est requis"),
  subheading: z.string().optional(),
  cta: z
    .object({
      text: z.string(),
      href: z.string(),
    })
    .optional(),
  secondaryCta: z
    .object({
      text: z.string(),
      href: z.string(),
    })
    .optional(),
  image: z.string().url().optional().nullable(),
  alignment: z.enum(["left", "center", "right"]).default("center"),
});

export type HeroData = z.infer<typeof heroSchema>;

