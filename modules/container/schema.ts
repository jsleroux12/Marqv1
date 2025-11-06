import { z } from "zod";

export const containerSchema = z.object({
  maxWidth: z.enum(["sm", "md", "lg", "xl", "2xl", "full"]).default("xl"),
  padding: z.enum(["none", "sm", "md", "lg"]).default("md"),
  alignment: z.enum(["left", "center", "right"]).default("left"),
});

export type ContainerData = z.infer<typeof containerSchema>;

