
import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(1, "Product name is required"),

  price: z.number().positive("Price must be greater than zero"),

  category: z.string().min(1, "Category is required"),
});
export type CreateProductInput = z.infer<typeof createProductSchema>;