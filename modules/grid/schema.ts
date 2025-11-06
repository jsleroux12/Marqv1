import { z } from "zod";

export const gridSchema = z.object({
  columns: z.number().min(1).max(12).default(3),
  rows: z.number().min(1).max(12).optional(),
  gap: z.enum(["none", "sm", "md", "lg"]).default("md"),
  autoRows: z.boolean().default(true),
});

export type GridData = z.infer<typeof gridSchema>;

