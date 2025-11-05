import { z } from "zod";

export const faqSchema = z.object({
  heading: z.string().optional(),
  questions: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  ),
});

export type FAQData = z.infer<typeof faqSchema>;

