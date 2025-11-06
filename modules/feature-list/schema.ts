import { z } from "zod";

export const featureListSchema = z.object({
  heading: z.string().optional(),
  description: z.string().optional(),
  features: z.array(
    z.object({
      title: z.string().min(1, "Le titre est requis"),
      description: z.string().optional(),
      icon: z.string().optional(),
    })
  ).default([]),
  layout: z.enum(["list", "grid", "compact"]).default("list"),
  columns: z.number().min(1).max(4).default(2),
});

export type FeatureListData = z.infer<typeof featureListSchema>;

