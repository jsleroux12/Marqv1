import { z } from "zod";

export const titleSubtitleSchema = z.object({
  title: z.string().min(1, "Le titre est requis"),
  subtitle: z.string().optional(),
  alignment: z.enum(["left", "center", "right"]).default("center"),
  titleSize: z.enum(["sm", "md", "lg", "xl", "2xl"]).default("xl"),
  spacing: z.enum(["none", "sm", "md", "lg"]).default("md"),
});

export type TitleSubtitleData = z.infer<typeof titleSubtitleSchema>;

