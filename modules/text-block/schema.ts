import { z } from "zod";

export const textBlockSchema = z.object({
  text: z.string().min(1, "Le texte est requis"),
  alignment: z.enum(["left", "center", "right", "justify"]).default("left"),
  size: z.enum(["sm", "md", "lg", "xl"]).default("md"),
  color: z.enum(["default", "muted", "primary", "secondary"]).default("default"),
  maxWidth: z.enum(["sm", "md", "lg", "xl", "full"]).default("full"),
});

export type TextBlockData = z.infer<typeof textBlockSchema>;

