import { z } from "zod";

export const bannerSchema = z.object({
  text: z.string().min(1, "Le texte est requis"),
  variant: z.enum(["default", "success", "warning", "error", "info"]).default("default"),
  dismissible: z.boolean().default(false),
  cta: z
    .object({
      text: z.string(),
      href: z.string(),
    })
    .optional(),
});

export type BannerData = z.infer<typeof bannerSchema>;

