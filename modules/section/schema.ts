import { z } from "zod";

export const sectionSchema = z.object({
  padding: z.enum(["none", "sm", "md", "lg", "xl"]).default("md"),
  background: z.enum(["none", "muted", "primary", "secondary"]).default("none"),
  maxWidth: z.enum(["sm", "md", "lg", "xl", "full"]).default("full"),
  alignment: z.enum(["left", "center", "right"]).default("left"),
});

export type SectionData = z.infer<typeof sectionSchema>;

