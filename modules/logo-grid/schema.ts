import { z } from "zod";

export const logoGridSchema = z.object({
  heading: z.string().optional(),
  description: z.string().optional(),
  logos: z.array(
    z.object({
      url: z.string().url(),
      alt: z.string(),
      name: z.string().optional(),
      href: z.string().url().optional(),
    })
  ),
  columns: z.enum(["2", "3", "4", "5", "6"]).default("4"),
  grayscale: z.boolean().default(false),
  hoverEffect: z.boolean().default(true),
});

export type LogoGridData = z.infer<typeof logoGridSchema>;

