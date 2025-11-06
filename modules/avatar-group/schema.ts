import { z } from "zod";

export const avatarGroupSchema = z.object({
  heading: z.string().optional(),
  description: z.string().optional(),
  avatars: z.array(
    z.object({
      url: z.string().url(),
      alt: z.string(),
      name: z.string().optional(),
      role: z.string().optional(),
      href: z.string().url().optional(),
    })
  ),
  columns: z.enum(["2", "3", "4", "5", "6"]).default("4"),
  size: z.enum(["sm", "md", "lg"]).default("md"),
  showNames: z.boolean().default(true),
  showRoles: z.boolean().default(false),
});

export type AvatarGroupData = z.infer<typeof avatarGroupSchema>;

