'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { Product, ProductStatus } from '@/lib/types';
import { getProduct, changeProductStatus } from '@/lib/api';
import { isAuthenticated, getUserRole, canEdit, canChangeStatus } from '@/lib/auth';

const statusColors = {
  draft: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  published: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  archived: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
};

export default function ProductDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    loadProduct();
  }, [id, router]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const data = await getProduct(id);
      setProduct(data);
    } catch (error) {
      console.error('Failed to load product:', error);
      alert('Failed to load product');
      router.push('/products');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus: ProductStatus) => {
    if (!product) return;
    
    try {
      await changeProductStatus(product.id, newStatus);
      await loadProduct();
    } catch (error) {
      console.error('Failed to change status:', error);
      alert('Failed to change product status');
    }
  };

  const handleEdit = () => {
    router.push(`/products/${id}/edit`);
  };

  const handleBack = () => {
    router.push('/products');
  };

  const userRole = getUserRole();
  const canUserEdit = canEdit(userRole);
  const canUserChangeStatus = canChangeStatus(userRole);

  if (!isAuthenticated()) {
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
        <div className="mb-6">
          <button
            onClick={handleBack}
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
          >
            ← Back to Products
          </button>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Product Details</h2>
            <div className="flex space-x-2">
              {canUserEdit && product.status !== 'archived' && (
                <button
                  onClick={handleEdit}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200"
                >
                  Edit Product
                </button>
              )}
              {canUserChangeStatus && (
                <>
                  {product.status === 'draft' && (
                    <button
                      onClick={() => handleStatusChange('published')}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition duration-200"
                    >
                      Publish
                    </button>
                  )}
                  {product.status === 'published' && (
                    <button
                      onClick={() => handleStatusChange('archived')}
                      className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg transition duration-200"
                    >
                      Archive
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
          <div className="px-6 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-300 mb-1">Product Name</label>
                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{product.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-300 mb-1">Category</label>
                <p className="text-lg text-gray-900 dark:text-gray-100">{product.category}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-300 mb-1">Price</label>
                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {product.currency} {product.price.toFixed(2)}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-300 mb-1">SKU</label>
                <p className="text-lg text-gray-900 dark:text-gray-100 font-mono">{product.sku}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-300 mb-1">Status</label>
                <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${statusColors[product.status]}`}>
                  {product.status}
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-300 mb-1">Version</label>
                <p className="text-lg text-gray-900 dark:text-gray-100">v{product.version}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-300 mb-1">Created At</label>
                <p className="text-lg text-gray-900 dark:text-gray-100">
                  {new Date(product.createdAt).toLocaleString()}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-300 mb-1">Last Updated</label>
                <p className="text-lg text-gray-900 dark:text-gray-100">
                  {new Date(product.updatedAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
