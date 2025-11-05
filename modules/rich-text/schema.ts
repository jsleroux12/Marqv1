import { z } from "zod";

export const richTextSchema = z.object({
  content: z.string(),
});

export type RichTextData = z.infer<typeof richTextSchema>;

