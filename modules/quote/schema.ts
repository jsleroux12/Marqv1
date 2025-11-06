import { z } from "zod";

export const quoteSchema = z.object({
  quote: z.string().min(1, "La citation est requise"),
  author: z.string().optional(),
  alignment: z.enum(["left", "center", "right"]).default("center"),
  variant: z.enum(["default", "bordered", "highlighted"]).default("default"),
  size: z.enum(["sm", "md", "lg"]).default("md"),
});

export type QuoteData = z.infer<typeof quoteSchema>;

