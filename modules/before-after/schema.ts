import { z } from "zod";

export const beforeAfterSchema = z.object({
  heading: z.string().optional(),
  description: z.string().optional(),
  beforeImage: z.object({
    url: z.string().url(),
    alt: z.string(),
    label: z.string().optional(),
  }),
  afterImage: z.object({
    url: z.string().url(),
    alt: z.string(),
    label: z.string().optional(),
  }),
  orientation: z.enum(["horizontal", "vertical"]).default("horizontal"),
  defaultPosition: z.number().min(0).max(100).default(50),
  showLabels: z.boolean().default(true),
});

export type BeforeAfterData = z.infer<typeof beforeAfterSchema>;

