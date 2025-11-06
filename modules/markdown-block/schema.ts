import { z } from "zod";

export const markdownBlockSchema = z.object({
  content: z.string().min(1, "Le contenu Markdown est requis"),
  maxWidth: z.enum(["sm", "md", "lg", "xl", "full"]).default("lg"),
});

export type MarkdownBlockData = z.infer<typeof markdownBlockSchema>;

