import { z } from "zod";

export const uspRowSchema = z.object({
  heading: z.string().optional(),
  usps: z.array(
    z.object({
      icon: z.string().optional(),
      title: z.string(),
      description: z.string().optional(),
    })
  ),
  columns: z.enum(["2", "3", "4"]).default("3"),
});

export type USPRowData = z.infer<typeof uspRowSchema>;

