// lib/validators/local.schema.ts
import { z } from "zod";

export const localSchema = z.object({
  title: z.string().min(2, "Title is required"),
  imageUrl: z.any().optional(), 
});

export type LocalFormValues = z.infer<typeof localSchema>;
 