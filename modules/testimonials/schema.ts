import { z } from "zod";

export const testimonialsSchema = z.object({
  heading: z.string().optional(),
  testimonials: z.array(
    z.object({
      quote: z.string(),
      author: z.string(),
      role: z.string().optional(),
      image: z.string().url().optional(),
    })
  ),
});

export type TestimonialsData = z.infer<typeof testimonialsSchema>;

