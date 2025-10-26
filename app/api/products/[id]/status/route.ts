import { NextRequest, NextResponse } from 'next/server';
import { Product } from '@/lib/types';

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

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { status } = await request.json();
    const index = products.findIndex((p) => p.id === params.id);

    if (index === -1) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    const currentProduct = products[index];
    const updatedProduct: Product = {
      ...currentProduct,
      status,
      updatedAt: new Date().toISOString(),
    };

    products[index] = updatedProduct;

    return NextResponse.json(updatedProduct);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to change product status' },
      { status: 500 }
    );
  }
}
