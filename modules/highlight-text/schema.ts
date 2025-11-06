import { z } from "zod";

export const highlightTextSchema = z.object({
  text: z.string().min(1, "Le texte est requis"),
  highlightColor: z.enum(["yellow", "blue", "green", "red", "purple", "pink"]).default("yellow"),
  variant: z.enum(["underline", "background", "outline"]).default("background"),
  alignment: z.enum(["left", "center", "right"]).default("left"),
});

export type HighlightTextData = z.infer<typeof highlightTextSchema>;

