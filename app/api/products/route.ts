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

let nextId = 6;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  
  const search = searchParams.get('search')?.toLowerCase();
  const category = searchParams.get('category');
  const status = searchParams.get('status');
  const page = parseInt(searchParams.get('page') || '1');
  const pageSize = parseInt(searchParams.get('pageSize') || '10');
  const sort = searchParams.get('sort') || 'createdAt';

  let filtered = [...products];

  if (search) {
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(search) ||
        p.sku.toLowerCase().includes(search)
    );
  }

  if (category) {
    filtered = filtered.filter((p) => p.category === category);
  }

  if (status) {
    filtered = filtered.filter((p) => p.status === status);
  }

  filtered.sort((a, b) => {
    const aVal = a[sort as keyof Product];
    const bVal = b[sort as keyof Product];
    
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return bVal.localeCompare(aVal);
    }
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return bVal - aVal;
    }
    return 0;
  });

  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const data = filtered.slice(start, end);

  return NextResponse.json({
    data,
    total,
    page,
    pageSize,
    totalPages,
  });
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    const newProduct: Product = {
      ...data,
      id: String(nextId++),
      version: 1,
      status: data.status || 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    products.push(newProduct);

    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
