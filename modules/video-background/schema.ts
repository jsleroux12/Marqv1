import { z } from "zod";

export const videoBackgroundSchema = z.object({
  videoUrl: z.string().url("URL invalide"),
  fallbackImage: z.string().url("URL invalide").optional(),
  heading: z.string().optional(),
  subheading: z.string().optional(),
  cta: z.object({
    text: z.string(),
    href: z.string(),
  }).optional(),
  overlay: z.boolean().default(true),
  overlayOpacity: z.number().min(0).max(100).default(50),
  autoplay: z.boolean().default(true),
  loop: z.boolean().default(true),
  muted: z.boolean().default(true),
  alignment: z.enum(["left", "center", "right"]).default("center"),
});

export type VideoBackgroundData = z.infer<typeof videoBackgroundSchema>;

