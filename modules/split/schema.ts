import { z } from "zod";

export const splitSchema = z.object({
  ratio: z.enum(["50-50", "33-67", "67-33", "25-75", "75-25"]).default("50-50"),
  gap: z.enum(["none", "sm", "md", "lg"]).default("md"),
  reverse: z.boolean().default(false),
});

export type SplitData = z.infer<typeof splitSchema>;

