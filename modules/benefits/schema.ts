import { z } from "zod";

export const benefitsSchema = z.object({
  heading: z.string().optional(),
  description: z.string().optional(),
  benefits: z.array(
    z.object({
      icon: z.string().optional(),
      title: z.string(),
      description: z.string(),
    })
  ),
  columns: z.enum(["2", "3", "4"]).default("3"),
});

export type BenefitsData = z.infer<typeof benefitsSchema>;

