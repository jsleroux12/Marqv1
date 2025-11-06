import { z } from "zod";

export const mediaTextSchema = z.object({
  heading: z.string().optional(),
  description: z.string().optional(),
  media: z.object({
    type: z.enum(["image", "video"]),
    url: z.string().url(),
    alt: z.string().optional(),
  }),
  text: z.string(),
  layout: z.enum(["media-left", "media-right"]).default("media-left"),
  alignment: z.enum(["left", "center", "right"]).default("left"),
  cta: z.object({
    text: z.string(),
    href: z.string(),
  }).optional(),
});

export type MediaTextData = z.infer<typeof mediaTextSchema>;

