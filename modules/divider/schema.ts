import { z } from "zod";

export const dividerSchema = z.object({
  style: z.enum(["solid", "dashed", "dotted"]).default("solid"),
  thickness: z.enum(["thin", "medium", "thick"]).default("medium"),
  spacing: z.enum(["none", "sm", "md", "lg"]).default("md"),
});

export type DividerData = z.infer<typeof dividerSchema>;

