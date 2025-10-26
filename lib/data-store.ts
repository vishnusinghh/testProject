import { Product } from './types';

let products: Product[] = [
  {
    id: '1',
    name: 'Laptop Pro 15',
    category: 'Electronics',
    price: 1299.99,
    currency: 'USD',
    sku: 'LAP-PRO-15',
    status: 'published',
    version: 1,
    createdAt: '2025-01-15T10:00:00.000Z',
    updatedAt: '2025-01-15T10:00:00.000Z',
  },
  {
    id: '2',
    name: 'Wireless Mouse',
    category: 'Electronics',
    price: 29.99,
    currency: 'USD',
    sku: 'MOU-WRL-01',
    status: 'published',
    version: 1,
    createdAt: '2025-01-16T09:30:00.000Z',
    updatedAt: '2025-01-16T09:30:00.000Z',
  },
  {
    id: '3',
    name: 'Programming Book Bundle',
    category: 'Books',
    price: 599.0,
    currency: 'INR',
    sku: 'BK-PRG-BND',
    status: 'draft',
    version: 1,
    createdAt: '2025-01-17T14:20:00.000Z',
    updatedAt: '2025-01-17T14:20:00.000Z',
  },
  {
    id: '4',
    name: 'Mechanical Keyboard',
    category: 'Electronics',
    price: 89.99,
    currency: 'USD',
    sku: 'KBD-MCH-01',
    status: 'published',
    version: 2,
    createdAt: '2025-01-10T08:00:00.000Z',
    updatedAt: '2025-01-18T11:45:00.000Z',
  },
  {
    id: '5',
    name: 'USB-C Hub',
    category: 'Electronics',
    price: 39.99,
    currency: 'USD',
    sku: 'HUB-USC-01',
    status: 'archived',
    version: 1,
    createdAt: '2024-12-01T10:00:00.000Z',
    updatedAt: '2025-01-05T16:30:00.000Z',
  },
];

let nextId = 6;

export function getProducts(): Product[] {
  return products.map(p => ({ ...p }));
}

export function getProductById(id: string): Product | undefined {
  const product = products.find((p) => p.id === id);
  return product ? { ...product } : undefined;
}

export function createProduct(productData: {
  name: string;
  category: string;
  price: number;
  currency: 'INR' | 'USD';
  sku: string;
  status: 'draft' | 'published' | 'archived';
}): Product {
  const newProduct: Product = {
    ...productData,
    id: String(nextId++),
    version: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  products.push(newProduct);
  return { ...newProduct };
}

export function updateProduct(id: string, productData: {
  name: string;
  category: string;
  price: number;
  currency: 'INR' | 'USD';
  sku: string;
}): Product | null {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const currentProduct = products[index];
  
  const updatedProduct: Product = {
    ...currentProduct,
    name: productData.name,
    category: productData.category,
    price: productData.price,
    currency: productData.currency,
    sku: productData.sku,
    version: currentProduct.version + 1,
    updatedAt: new Date().toISOString(),
  };
  
  products[index] = updatedProduct;
  return { ...updatedProduct };
}

export function updateProductStatus(id: string, status: 'draft' | 'published' | 'archived'): Product | null {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const currentProduct = products[index];
  
  const updatedProduct: Product = {
    ...currentProduct,
    status,
    version: currentProduct.version + 1,
    updatedAt: new Date().toISOString(),
  };
  
  products[index] = updatedProduct;
  return { ...updatedProduct };
}
