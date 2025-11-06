import { z } from "zod";

export const footerSchema = z.object({
  logo: z.string().url().optional().nullable(),
  logoText: z.string().optional(),
  description: z.string().optional(),
  columns: z.array(
    z.object({
      title: z.string(),
      links: z.array(
        z.object({
          label: z.string(),
          href: z.string(),
        })
      ).default([]),
    })
  ).default([]),
  socialLinks: z.array(
    z.object({
      label: z.string(),
      href: z.string(),
      icon: z.string().optional(),
    })
  ).default([]),
  copyright: z.string().optional(),
});

export type FooterData = z.infer<typeof footerSchema>;

