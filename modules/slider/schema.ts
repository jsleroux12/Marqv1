import { z } from "zod";

export const sliderSchema = z.object({
  heading: z.string().optional(),
  slides: z.array(
    z.object({
      url: z.string().url(),
      alt: z.string(),
      title: z.string().optional(),
      description: z.string().optional(),
    })
  ),
  autoplay: z.boolean().default(true),
  autoplayInterval: z.number().default(5000),
  showArrows: z.boolean().default(true),
  showDots: z.boolean().default(true),
});

export type SliderData = z.infer<typeof sliderSchema>;

