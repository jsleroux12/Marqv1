import { z } from "zod";

export const statsSchema = z.object({
  heading: z.string().optional(),
  description: z.string().optional(),
  stats: z.array(
    z.object({
      value: z.string(),
      label: z.string(),
      icon: z.string().optional(),
      suffix: z.string().optional(),
    })
  ),
  columns: z.enum(["2", "3", "4"]).default("4"),
});

export type StatsData = z.infer<typeof statsSchema>;

