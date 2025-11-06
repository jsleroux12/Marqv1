import { z } from "zod";

export const columnsSchema = z.object({
  columns: z.number().min(1).max(12).default(2),
  gap: z.enum(["none", "sm", "md", "lg"]).default("md"),
  equalHeight: z.boolean().default(false),
});

export type ColumnsData = z.infer<typeof columnsSchema>;

