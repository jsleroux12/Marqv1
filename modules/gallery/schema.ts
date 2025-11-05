import { z } from "zod";

export const gallerySchema = z.object({
  heading: z.string().optional(),
  images: z.array(
    z.object({
      url: z.string().url(),
      alt: z.string(),
    })
  ),
  columns: z.enum(["2", "3", "4"]).default("3"),
});

export type GalleryData = z.infer<typeof gallerySchema>;

