export type Currency = 'INR' | 'USD';
export type ProductStatus = 'draft' | 'published' | 'archived';
export type UserRole = 'admin' | 'editor' | 'viewer';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  currency: Currency;
  sku: string;
  status: ProductStatus;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  username: string;
  role: UserRole;
}

export interface AuthResponse {
  token: string;
  role: UserRole;
  username: string;
}

export interface ProductFilters {
  search?: string;
  category?: string;
  status?: ProductStatus;
  page?: number;
  pageSize?: number;
  sort?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
