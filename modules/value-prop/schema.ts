import { z } from "zod";

export const valuePropSchema = z.object({
  heading: z.string().optional(),
  subheading: z.string().optional(),
  description: z.string().optional(),
  image: z.string().optional(),
  cta: z.object({
    text: z.string(),
    href: z.string(),
  }).optional(),
  alignment: z.enum(["left", "right"]).default("left"),
});

export type ValuePropData = z.infer<typeof valuePropSchema>;

