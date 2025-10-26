import { NextRequest, NextResponse } from 'next/server';
import { updateProductStatus } from '@/lib/data-store';
import { z } from 'zod';
import { requireAuth, canUserChangeStatus } from '@/lib/auth-server';

const statusSchema = z.object({
  status: z.enum(['draft', 'published', 'archived']),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAuth(request);
  if (!auth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!canUserChangeStatus(auth.role)) {
    return NextResponse.json({ error: 'Forbidden - Admin only' }, { status: 403 });
  }

  try {
    const body = await request.json();
    
    const validationResult = statusSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid status', details: validationResult.error.issues },
        { status: 400 }
      );
    }

    const updatedProduct = updateProductStatus(params.id, validationResult.data.status);

    if (!updatedProduct) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedProduct);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to change product status' },
      { status: 500 }
    );
  }
}
