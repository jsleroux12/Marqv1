import { z } from "zod";

export const headerSchema = z.object({
  logo: z.string().url().optional().nullable(),
  logoText: z.string().optional(),
  navigation: z.array(
    z.object({
      label: z.string(),
      href: z.string(),
    })
  ).default([]),
  cta: z
    .object({
      text: z.string(),
      href: z.string(),
    })
    .optional(),
  sticky: z.boolean().default(true),
  transparent: z.boolean().default(false),
});

export type HeaderData = z.infer<typeof headerSchema>;

