import { z } from "zod";

export const countdownSchema = z.object({
  heading: z.string().optional(),
  description: z.string().optional(),
  targetDate: z.string(),
  showDays: z.boolean().default(true),
  showHours: z.boolean().default(true),
  showMinutes: z.boolean().default(true),
  showSeconds: z.boolean().default(true),
});

export type CountdownData = z.infer<typeof countdownSchema>;

