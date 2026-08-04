import { z } from "zod";

export const createUserSchema = z.object({
  full_name: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role_id: z.string().uuid("Invalid role_id UUID format"),
  avatar_url: z.string().optional().nullable(),
  bio: z.string().optional().nullable(),
  bio_visibility: z.enum(["private", "public"]).optional(),
  is_active: z.boolean().optional(),
});

export const updateUserSchema = z.object({
  full_name: z.string().min(2).optional(),
  email: z.string().email().optional(),
  role_id: z.string().uuid().optional(),
  avatar_url: z.string().optional().nullable(),
  bio: z.string().optional().nullable(),
  bio_visibility: z.enum(["private", "public"]).optional(),
  is_active: z.boolean().optional(),
});

export const idParamSchema = z.object({
  id: z.string().uuid("Invalid UUID format"),
});
