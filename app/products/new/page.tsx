'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import ThemeToggle from '@/components/ThemeToggle';
import ProductForm from '@/components/ProductForm';
import { ProductFormData } from '@/lib/validation';
import { createProduct } from '@/lib/api';
import { isAuthenticated, canEdit, getUserRole } from '@/lib/auth';

export default function NewProductPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    const userRole = getUserRole();
    if (!canEdit(userRole)) {
      alert('You do not have permission to create products');
      router.push('/products');
    }
  }, [router]);

  const handleSubmit = async (data: ProductFormData) => {
    try {
      setIsLoading(true);
      await createProduct(data);
      router.push('/products');
    } catch (error) {
      console.error('Failed to create product:', error);
      alert('Failed to create product');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated() || !canEdit(getUserRole())) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-gray-100">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Create New Product</h2>
        <ProductForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </div>
  );
}
