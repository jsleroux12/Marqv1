import { z } from "zod";

export const imageSchema = z.object({
  url: z.string().url("URL invalide"),
  alt: z.string(),
  caption: z.string().optional(),
  width: z.enum(["sm", "md", "lg", "full"]).default("lg"),
});

export type ImageData = z.infer<typeof imageSchema>;

