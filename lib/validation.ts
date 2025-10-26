import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.string().min(1, 'Category is required'),
  price: z.number().positive('Price must be greater than 0'),
  currency: z.enum(['INR', 'USD']),
  sku: z.string().min(1, 'SKU is required'),
  status: z.enum(['draft', 'published', 'archived']).default('draft'),
});

export type ProductFormData = z.infer<typeof productSchema>;

export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
