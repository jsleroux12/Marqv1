import { z } from "zod";

export const videoEmbedSchema = z.object({
  url: z.string().url("URL invalide"),
  title: z.string().optional(),
  description: z.string().optional(),
  aspectRatio: z.enum(["16:9", "4:3", "1:1"]).default("16:9"),
  autoplay: z.boolean().default(false),
  loop: z.boolean().default(false),
  muted: z.boolean().default(false),
  controls: z.boolean().default(true),
});

export type VideoEmbedData = z.infer<typeof videoEmbedSchema>;

