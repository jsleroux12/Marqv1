import { z } from "zod";

export const typoShowcaseSchema = z.object({
  heading: z.string().min(1, "Le titre est requis"),
  paragraph: z.string().optional(),
  showAllSizes: z.boolean().default(false),
  alignment: z.enum(["left", "center", "right"]).default("left"),
});

export type TypoShowcaseData = z.infer<typeof typoShowcaseSchema>;

