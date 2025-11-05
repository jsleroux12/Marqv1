import { z } from "zod";

export const contactFormSchema = z.object({
  heading: z.string(),
  description: z.string().optional(),
  submitText: z.string().default("Envoyer"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

