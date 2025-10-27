export function deleteProduct(id: string): boolean {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
}
import { Product } from './types';

let products: Product[] = [
 

  {
    id: '6',
    name: 'Wireless Mouse',
    category: 'Electronics',
    price: 899,
    currency: 'INR',
    sku: 'WM-001',
    status: 'draft',
    version: 1,
    createdAt: '2025-10-27T00:00:00.000Z',
    updatedAt: '2025-10-27T00:00:00.000Z',
  },
  {
    id: '7',
    name: 'USB-C Charger',
    category: 'Electronics',
    price: 1499,
    currency: 'INR',
    sku: 'UC-022',
    status: 'published',
    version: 2,
    createdAt: '2025-10-27T00:00:00.000Z',
    updatedAt: '2025-10-27T00:00:00.000Z',
  },
  {
    id: '8',
    name: 'Notebook A5',
    category: 'Stationery',
    price: 120,
    currency: 'INR',
    sku: 'NB-109',
    status: 'published',
    version: 1,
    createdAt: '2025-10-27T00:00:00.000Z',
    updatedAt: '2025-10-27T00:00:00.000Z',
  },
  {
    id: '9',
    name: 'Fiction Book',
    category: 'Books',
    price: 399,
    currency: 'INR',
    sku: 'BK-501',
    status: 'draft',
    version: 1,
    createdAt: '2025-10-27T00:00:00.000Z',
    updatedAt: '2025-10-27T00:00:00.000Z',
  },
  {
    id: '10',
    name: 'Water Bottle',
    category: 'Sports',
    price: 249,
    currency: 'INR',
    sku: 'WB-210',
    status: 'archived',
    version: 3,
    createdAt: '2025-10-27T00:00:00.000Z',
    updatedAt: '2025-10-27T00:00:00.000Z',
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
