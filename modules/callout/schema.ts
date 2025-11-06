import { z } from "zod";

export const calloutSchema = z.object({
  title: z.string().optional(),
  content: z.string().min(1, "Le contenu est requis"),
  variant: z.enum(["info", "warning", "success", "error", "default"]).default("info"),
  icon: z.string().optional(),
});

export type CalloutData = z.infer<typeof calloutSchema>;

