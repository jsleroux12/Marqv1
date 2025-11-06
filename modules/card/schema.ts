import { z } from "zod";

export const cardSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  image: z.string().url().optional().nullable(),
  cta: z
    .object({
      text: z.string(),
      href: z.string(),
    })
    .optional(),
  variant: z.enum(["default", "outline", "elevated"]).default("default"),
});

export type CardData = z.infer<typeof cardSchema>;

