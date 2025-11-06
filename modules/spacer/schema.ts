import { z } from "zod";

export const spacerSchema = z.object({
  height: z.enum(["sm", "md", "lg", "xl", "2xl"]).default("md"),
});

export type SpacerData = z.infer<typeof spacerSchema>;

