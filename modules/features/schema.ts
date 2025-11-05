import { z } from "zod";

export const featuresSchema = z.object({
  heading: z.string().optional(),
  features: z.array(
    z.object({
      icon: z.string(),
      title: z.string(),
      description: z.string(),
    })
  ),
});

export type FeaturesData = z.infer<typeof featuresSchema>;

