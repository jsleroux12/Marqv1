import { z } from "zod";

export const badgesSchema = z.object({
  heading: z.string().optional(),
  badges: z.array(
    z.object({
      text: z.string(),
      variant: z.enum(["default", "secondary", "outline", "destructive"]).default("default"),
    })
  ),
  alignment: z.enum(["left", "center", "right"]).default("center"),
});

export type BadgesData = z.infer<typeof badgesSchema>;

