'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import ProductForm from '@/components/ProductForm';
import { Product } from '@/lib/types';
import { ProductFormData } from '@/lib/validation';
import { getProduct, updateProduct } from '@/lib/api';
import { isAuthenticated, canEdit, getUserRole } from '@/lib/auth';

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    const userRole = getUserRole();
    if (!canEdit(userRole)) {
      alert('You do not have permission to edit products');
      router.push('/products');
      return;
    }

    loadProduct();
  }, [id, router]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const data = await getProduct(id);
      
      if (data.status === 'archived') {
        alert('Cannot edit archived products');
        router.push('/products');
        return;
      }
      
      setProduct(data);
    } catch (error) {
      console.error('Failed to load product:', error);
      alert('Failed to load product');
      router.push('/products');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data: ProductFormData) => {
    if (!product) return;
    
    try {
      setIsSubmitting(true);
      await updateProduct(id, data);
      router.push('/products');
    } catch (error) {
      console.error('Failed to update product:', error);
      alert('Failed to update product');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated() || !canEdit(getUserRole())) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8 text-center">
            <div className="text-gray-600 dark:text-gray-300">Loading product...</div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Edit Product</h2>
        <ProductForm
          product={product}
          onSubmit={handleSubmit}
          isLoading={isSubmitting}
        />
      </div>
    </div>
  );
}
